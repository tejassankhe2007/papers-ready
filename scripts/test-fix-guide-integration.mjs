// Integration, privacy and translation tests for the Fix-It Guide (Feature 4).
// Run with: npm run test:fix-guide-integration
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { UI_STRINGS } from '../src/i18n/translations.js'
import { hindi } from '../src/language.js'

const here = dirname(fileURLToPath(import.meta.url))
const read = (relativePath) => readFileSync(join(here, relativePath), 'utf8')

let failures = 0

function run(name, callback) {
  try {
    callback()
    console.log(`PASS  ${name}`)
  } catch (error) {
    failures += 1
    console.log(`FAIL  ${name}`)
    console.log(`      ${error.message}`)
  }
}

function assertNoPrivacyLeaks(source, relativePath) {
  assert.doesNotMatch(
    source,
    /\b(localStorage|sessionStorage|indexedDB)\s*\./,
    `${relativePath} uses browser storage`,
  )
  assert.doesNotMatch(
    source,
    /\bdocument\.cookie\b/,
    `${relativePath} uses cookies`,
  )
  assert.doesNotMatch(
    source,
    /\b(fetch|XMLHttpRequest|sendBeacon)\s*\(/,
    `${relativePath} sends data over the network`,
  )
  assert.doesNotMatch(
    source,
    /\b(URLSearchParams|useSearchParams|useParams)\b/,
    `${relativePath} puts data in the URL`,
  )
}

function extractTranslationCalls(source) {
  const keys = new Set()
  const patterns = [
    /\bt\(\s*'((?:[^'\\]|\\.)*)'/g,
    /\bt\(\s*"((?:[^"\\]|\\.)*)"/g,
  ]
  for (const pattern of patterns) {
    for (const match of source.matchAll(pattern)) {
      keys.add(match[1].replace(/\\(['"\\])/g, '$1'))
    }
  }
  return keys
}

function placeholders(text) {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()
}

run('Fix-It Guide files never touch storage, cookies, network or URL params', () => {
  const featureFiles = [
    '../src/pages/FixGuide.jsx',
    '../src/data/fixGuide.json',
    '../src/App.jsx',
    '../src/components/Navbar.jsx',
    '../src/components/Footer.jsx',
    '../src/utils/pageReload.js',
  ]

  for (const relativePath of featureFiles) {
    assertNoPrivacyLeaks(read(relativePath), relativePath)
  }
})

run('Fix-It Guide route and navigation links exist', () => {
  const app = read('../src/App.jsx')
  assert.match(app, /import FixItGuide from '\.\/pages\/FixItGuide\.jsx'/)
  assert.match(app, /<Route path="fix-guide" element=\{<FixItGuide \/>} \/>/)

  const navbar = read('../src/components/Navbar.jsx')
  assert.match(navbar, /to: '\/fix-guide', label: 'common\.fixGuide'/)

  const footer = read('../src/components/Footer.jsx')
  assert.match(footer, /to="\/fix-guide"/)
  assert.match(footer, /t\('common\.fixGuide'\)/)

  const smoke = read('../scripts/smoke-test.mjs')
  assert.match(smoke, /'\/fix-guide'/)
})

run('Fix-It Guide key exists in both shared dictionaries', () => {
  for (const language of ['en', 'hi']) {
    const value = UI_STRINGS[language]?.['common.fixGuide']
    assert.equal(
      typeof value === 'string' && value.trim().length > 0,
      true,
      `Missing ${language} translation: common.fixGuide`,
    )
  }
})

run('Every Fix-It Guide sentence key exists in Hindi with matching placeholders', () => {
  const source = read('../src/pages/FixGuide.jsx')
  const keys = extractTranslationCalls(source)

  assert.ok(keys.size > 10, `Expected many keys, found ${keys.size}`)
  assert.ok(keys.has('Official rules and fix-it steps for {service}.'))
  assert.ok(keys.has('Fix-it step'))
  assert.ok(keys.has('Official rule'))

  for (const key of keys) {
    if (key.startsWith('common.')) {
      for (const language of ['en', 'hi']) {
        assert.equal(typeof UI_STRINGS[language]?.[key] === 'string', true, `${language} ${key}`)
      }
      continue
    }

    const value = hindi[key]
    assert.equal(
      typeof value === 'string' && value.trim().length > 0,
      true,
      `Missing Hindi translation for: ${key}`,
    )
    assert.deepEqual(
      placeholders(value),
      placeholders(key),
      `Placeholder mismatch for: ${key}`,
    )
  }
})

run('Fix-It Guide data maps to a complete document roadmap', () => {
  const guide = JSON.parse(read('../src/data/fixGuide.json'))

  for (const [serviceId, service] of Object.entries(guide.services)) {
    assert.ok(service.documents.length > 0, `${serviceId} documents`)
    for (const doc of service.documents) {
      assert.ok(doc.fixStep && doc.source && doc.checkedOn, `${serviceId}.${doc.id}`)
    }

    const unverifiedIds = service.unverified.map((item) => item.id)
    assert.deepEqual(
      unverifiedIds,
      serviceId === 'pan' ? ['appearanceRules'] : ['onlineUploadLimits'],
    )
  }
})

if (failures) {
  console.error(`\n${failures} fix-guide integration test(s) failed`)
  process.exit(1)
}

console.log('\nAll Fix-It Guide integration tests passed.')
