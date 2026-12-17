// Browser checks over the Chrome DevTools Protocol. Run with:
//   npm run test:visual
// It needs a preview server and a Chrome started with --remote-debugging-port.
// See docs/Visual-Check.md for the exact commands.
import { writeFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { LANGUAGE_STORAGE_KEY } from '../src/i18n/languageStorage.js'

const here = dirname(fileURLToPath(import.meta.url))
const shotDir = join(here, '../.screens')

const BASE = process.env.VISUAL_BASE_URL || 'http://localhost:4173'
const DEBUG_URL = process.env.VISUAL_DEBUG_URL || 'http://127.0.0.1:9222'

const CHECKLIST =
  '/task/passport/checklist?applicationType=fresh&age=adult&serviceType=normal&employment=other'

const WIDTHS = [360, 375, 390, 430, 768, 1024, 1280, 1440]
const ROUTES = [
  { path: '/', screenshots: [360, 1280] },
  { path: '/about', screenshots: [360] },
  { path: '/task/passport', screenshots: [360] },
  { path: CHECKLIST, screenshots: [360] },
  { path: '/task/income-certificate' },
  { path: '/task/ration-card' },
  { path: '/task/domicile-certificate' },
  { path: '/task/caste-certificate' },
  { path: '/task/does-not-exist' },
  { path: '/no-such-page' },
]
const CASES = ROUTES.flatMap(({ path, screenshots = [] }) =>
  ['en', 'hi'].flatMap((language) =>
    WIDTHS.map((width) => ({
      path,
      width,
      language,
      shot: screenshots.includes(width) && width < 500,
    })),
  ),
)

let failures = 0

function fail(message) {
  failures += 1
  console.log(`FAIL  ${message}`)
}

function pass(message) {
  console.log(`PASS  ${message}`)
}

async function getPageTarget() {
  const response = await fetch(`${DEBUG_URL}/json/list`)
  if (!response.ok) throw new Error(`DevTools list failed: ${response.status}`)

  const targets = await response.json()
  const page = targets.find(
    (target) => target.type === 'page' && target.webSocketDebuggerUrl,
  )
  if (!page) throw new Error('No debuggable page target found')
  return page
}

function createClient(ws) {
  let nextId = 1
  const pending = new Map()
  const listeners = []

  ws.addEventListener('message', (event) => {
    const message = JSON.parse(event.data)

    if (message.id && pending.has(message.id)) {
      const { resolve, reject } = pending.get(message.id)
      pending.delete(message.id)
      if (message.error) reject(new Error(message.error.message))
      else resolve(message.result)
      return
    }

    for (const listener of listeners) listener(message)
  })

  return {
    send(method, params = {}) {
      const id = nextId++
      ws.send(JSON.stringify({ id, method, params }))
      return new Promise((resolve, reject) => {
        pending.set(id, { resolve, reject })
        setTimeout(() => {
          if (pending.delete(id)) reject(new Error(`${method} timed out`))
        }, 20000)
      })
    },
    on(listener) {
      listeners.push(listener)
    },
    off(listener) {
      const index = listeners.indexOf(listener)
      if (index >= 0) listeners.splice(index, 1)
    },
  }
}

/** One-shot load wait. The listener is removed, so later loads cannot resolve it. */
function waitForLoad(client) {
  return new Promise((resolve) => {
    const timer = setTimeout(finish, 6000)
    function finish() {
      clearTimeout(timer)
      client.off(listener)
      resolve()
    }
    function listener(message) {
      if (message.method === 'Page.loadEventFired') finish()
    }
    client.on(listener)
  })
}

async function navigate(client, url) {
  const loaded = waitForLoad(client)
  await client.send('Page.navigate', { url })
  await loaded
  await sleep(400)
}

async function reload(client) {
  const loaded = waitForLoad(client)
  await client.send('Page.reload', { ignoreCache: true })
  await loaded
  await sleep(400)
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Wait until React has actually mounted something inside #root. */
async function waitForApp(client) {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    const ready = await evaluate(
      client,
      `Boolean(document.documentElement && document.querySelector('#root')?.childElementCount)`,
    )
    if (ready) return
    await sleep(150)
  }
  throw new Error('The app never rendered into #root')
}

async function evaluate(client, expression) {
  const result = await client.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  })
  if (result?.exceptionDetails) {
    throw new Error(
      `Evaluation failed: ${
        result.exceptionDetails.exception?.description ??
        result.exceptionDetails.text
      }`,
    )
  }

  return result?.result?.value
}

async function load(client, path, width, language) {
  await client.send('Emulation.setDeviceMetricsOverride', {
    width,
    height: 900,
    deviceScaleFactor: 1,
    mobile: width < 768,
  })

  await navigate(client, `${BASE}${path}`)

  // A stale target can swallow the first navigation; check where we landed.
  let href = await evaluate(client, 'location.href')
  if (!href.startsWith(BASE)) {
    await navigate(client, `${BASE}${path}`)
    href = await evaluate(client, 'location.href')
    if (!href.startsWith(BASE)) {
      throw new Error(`Navigation failed: still on ${href}`)
    }
  }

  // The app reads the saved language on boot, so write it and reload once.
  const saved = await evaluate(
    client,
    `localStorage.getItem(${JSON.stringify(LANGUAGE_STORAGE_KEY)})`,
  )

  if (saved !== language) {
    await evaluate(
      client,
      `localStorage.setItem(${JSON.stringify(LANGUAGE_STORAGE_KEY)}, ${JSON.stringify(language)})`,
    )
    await reload(client)
  }

  await waitForApp(client)
  await sleep(200)
}

async function measure(client) {
  return evaluate(
    client,
    `(() => {
      const root = document.documentElement
      if (!root) return null
      const controls = [...document.querySelectorAll('button, input, summary, select, textarea')]
        .filter((el) => {
          const rect = el.getBoundingClientRect()
          const style = getComputedStyle(el)
          // sr-only inputs are 1px by design; their visible label is the target.
          return (
            rect.width >= 4 &&
            rect.height >= 4 &&
            style.visibility !== 'hidden'
          )
        })
        .map((el) => ({
          tag: el.tagName.toLowerCase(),
          label: (el.getAttribute('aria-label') || el.textContent || '').trim().slice(0, 40),
          height: Math.round(el.getBoundingClientRect().height * 10) / 10,
        }))
      return {
        lang: root.lang,
        title: document.title,
        scrollWidth: root.scrollWidth,
        innerWidth: window.innerWidth,
        smallControls: controls.filter((item) => item.height < 43.5),
        heading: document.querySelector('h1')?.textContent?.trim().slice(0, 80) ?? '',
      }
    })()`,
  )
}

async function main() {
  mkdirSync(shotDir, { recursive: true })

  const target = await getPageTarget()
  const ws = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    ws.addEventListener('open', resolve, { once: true })
    ws.addEventListener('error', reject, { once: true })
  })

  const client = createClient(ws)
  const consoleErrors = []

  client.on((message) => {
    if (message.method === 'Runtime.exceptionThrown') {
      consoleErrors.push(
        message.params.exceptionDetails?.exception?.description ?? 'exception',
      )
    }
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      consoleErrors.push(
        message.params.args
          .map((arg) => arg.value ?? arg.description ?? '')
          .join(' '),
      )
    }
  })

  await client.send('Page.enable')
  await client.send('Runtime.enable')

  for (const testCase of CASES) {
    const language = testCase.language ?? 'en'
    const label = `${testCase.path} @ ${testCase.width}px${language === 'hi' ? ' [hi]' : ''}`

    consoleErrors.length = 0
    await load(client, testCase.path, testCase.width, language)
    const metrics = await measure(client)

    if (!metrics) {
      fail(`${label} — the page did not render`)
      continue
    }

    if (metrics.lang !== language) {
      fail(`${label} — html lang is "${metrics.lang}", expected "${language}"`)
    } else {
      pass(`${label} — html lang="${metrics.lang}"`)
    }

    if (metrics.scrollWidth > metrics.innerWidth + 1) {
      fail(
        `${label} — horizontal overflow: content ${metrics.scrollWidth}px in a ${metrics.innerWidth}px viewport`,
      )
    } else {
      pass(`${label} — no horizontal overflow`)
    }

    if (metrics.smallControls.length > 0) {
      const list = metrics.smallControls
        .map((item) => `${item.tag} "${item.label}" ${item.height}px`)
        .join(', ')
      fail(`${label} — controls under 44px: ${list}`)
    } else {
      pass(`${label} — all buttons and inputs are 44px or taller`)
    }

    if (consoleErrors.length > 0) {
      fail(`${label} — console errors: ${consoleErrors.join(' | ')}`)
    } else {
      pass(`${label} — no console errors`)
    }

    if (testCase.shot) {
      const shot = await client.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
      })
      const name = `${testCase.path === '/' ? 'home' : testCase.path.replace(/^\//, '').replace(/[/?=&]/g, '-')}-${testCase.width}${language === 'hi' ? '-hi' : ''}.png`
      writeFileSync(join(shotDir, name), Buffer.from(shot.data, 'base64'))
    }
  }

  // Question flow persistence: answer, reload, and confirm the position and the
  // saved answer are restored from sessionStorage.
  consoleErrors.length = 0
  await load(client, '/task/passport', 390, 'en')
  const firstQuestion = await evaluate(
    client,
    `document.querySelector('#question-label')?.textContent ?? ''`,
  )
  await evaluate(
    client,
    `document.querySelector('[aria-labelledby="question-label"] button').click()`,
  )
  await sleep(400)
  const afterAnswer = await evaluate(
    client,
    `({ progress: document.querySelector('#question-label')?.textContent ?? '',
        draft: Object.keys(sessionStorage).filter((key) => key.startsWith('papers-ready:draft:')) })`,
  )

  if (afterAnswer.draft.length === 1) {
    pass('Question flow — one draft key is saved for the task')
  } else {
    fail(`Question flow — expected 1 draft key, found ${afterAnswer.draft.length}`)
  }

  await reload(client)
  const afterReload = await evaluate(
    client,
    `({ question: document.querySelector('#question-label')?.textContent ?? '',
        progress: document.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow') })`,
  )

  if (afterReload.progress === '50') {
    pass('Question flow — refresh restores the next question (progress 50%)')
  } else {
    fail(`Question flow — after refresh progress is ${afterReload.progress}, expected 50`)
  }

  if (afterReload.question && afterReload.question !== firstQuestion) {
    pass('Question flow — the question advanced after answering')
  } else {
    fail('Question flow — the question did not advance')
  }

  // Back to question 1 must keep the earlier answer selected.
  await evaluate(
    client,
    `[...document.querySelectorAll('main button')][0].click()`,
  )
  await sleep(400)
  const afterBack = await evaluate(
    client,
    `({ pressed: [...document.querySelectorAll('[role="group"] button')].map((el) => el.getAttribute('aria-pressed')),
        progress: document.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow') })`,
  )

  if (afterBack.progress === '25' && afterBack.pressed.includes('true')) {
    pass('Question flow — Back keeps the earlier answer selected')
  } else {
    fail(
      `Question flow — after Back progress is ${afterBack.progress} and pressed is ${afterBack.pressed.join(',')}`,
    )
  }

  // Start over clears both the draft and the saved ticks.
  await load(
    client,
    `${CHECKLIST}`,
    390,
    'en',
  )
  await evaluate(
    client,
    `[...document.querySelectorAll('button')].find((el) => el.textContent.includes('Start over')).click()`,
  )
  await sleep(600)
  const afterStartOver = await evaluate(
    client,
    `({ url: location.pathname,
        drafts: Object.keys(sessionStorage).filter((key) => key.startsWith('papers-ready:draft:')).length })`,
  )

  if (afterStartOver.url === '/task/passport' && afterStartOver.drafts === 0) {
    pass('Start over — returns to question 1 and clears the saved draft')
  } else {
    fail(
      `Start over — url ${afterStartOver.url}, drafts ${afterStartOver.drafts}`,
    )
  }

  if (consoleErrors.length > 0) {
    fail(`Question flow — console errors: ${consoleErrors.join(' | ')}`)
  } else {
    pass('Question flow — no console errors')
  }

  ws.close()

  if (failures) {
    console.error(`\n${failures} browser check(s) failed`)
    process.exit(1)
  }

  console.log('\nAll browser checks passed.')
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
