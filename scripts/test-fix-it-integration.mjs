// Integration, privacy and translation tests for the Fix-It Guide UI (Step 3).
// Run with: npm run test:fix-it-integration
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { UI_STRINGS } from '../src/i18n/translations.js'
import { hindi } from '../src/language.js'
import {
  buildRoadmap,
  detectIssues,
  getNextAction,
  getProgress,
} from '../src/utils/fixItLogic.js'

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
  assert.doesNotMatch(source, /\b(localStorage|sessionStorage|indexedDB)\s*\./, `${relativePath} uses browser storage`)
  assert.doesNotMatch(source, /\bdocument\.cookie\b/, `${relativePath} uses cookies`)
  assert.doesNotMatch(source, /\b(fetch|XMLHttpRequest|sendBeacon)\s*\(/, `${relativePath} sends data over the network`)
  assert.doesNotMatch(source, /\b(URLSearchParams|useSearchParams|useParams)\b/, `${relativePath} puts data in the URL`)
}

function extractTranslationCalls(source) {
  const keys = new Set()
  for (const pattern of [
    /\bt\(\s*'((?:[^'\\]|\\.)*)'/g,
    /\bt\(\s*"((?:[^"\\]|\\.)*)"/g,
  ]) {
    for (const match of source.matchAll(pattern)) {
      keys.add(match[1].replace(/\\(['"\\])/g, '$1'))
    }
  }
  return keys
}

function placeholders(text) {
  return [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort()
}

run('Fix-It Guide UI files never touch storage, cookies, network or URL params', () => {
  const files = [
    '../src/pages/FixItGuide.jsx',
    '../src/components/FixItProblemCard.jsx',
    '../src/components/FixItRoadmap.jsx',
    '../src/components/FixItNextAction.jsx',
    '../src/utils/fixItLogic.js',
    '../src/context/CheckSessionProvider.jsx',
  ]
  for (const relativePath of files) {
    assertNoPrivacyLeaks(read(relativePath), relativePath)
  }
})

run('Fix-It Guide route points to the new page and nav links remain', () => {
  const app = read('../src/App.jsx')
  assert.match(app, /import FixItGuide from '\.\/pages\/FixItGuide\.jsx'/)
  assert.match(app, /<Route path="fix-guide" element=\{<FixItGuide \/>} \/>/)
  assert.doesNotMatch(app, /import FixGuide from/)

  const navbar = read('../src/components/Navbar.jsx')
  assert.match(navbar, /label: 'common\.fixGuide'/)
  const footer = read('../src/components/Footer.jsx')
  assert.match(footer, /to="\/fix-guide"/)
})

run('In-memory session holds the service choice and marked documents', () => {
  const provider = read('../src/context/CheckSessionProvider.jsx')
  assert.match(provider, /const \[fixItState, setFixItState\] = useState/)
  assert.match(provider, /serviceId: '',\s*userDocuments: \[\]/)
  assert.match(provider, /const setFixItService = useCallback/)
  assert.match(provider, /const toggleFixItDocument = useCallback/)
  assert.match(provider, /fixItState,\s*setFixItService,\s*toggleFixItDocument/)
})

run('Every Fix-It Guide UI key exists in Hindi with matching placeholders', () => {
  const files = [
    '../src/pages/FixItGuide.jsx',
    '../src/components/FixItProblemCard.jsx',
    '../src/components/FixItRoadmap.jsx',
    '../src/components/FixItNextAction.jsx',
  ]
  const keys = new Set()
  for (const relativePath of files) {
    for (const key of extractTranslationCalls(read(relativePath))) keys.add(key)
  }

  assert.ok(keys.size > 20, `Expected many keys, found ${keys.size}`)
  assert.ok(keys.has('{done} of {total} documents ready'))
  assert.ok(keys.has('Blocked by: {names}'))

  for (const key of keys) {
    if (/^[A-Za-z0-9_]+\.[A-Za-z0-9_]+$/.test(key)) {
      for (const language of ['en', 'hi']) {
        assert.equal(typeof UI_STRINGS[language]?.[key] === 'string', true, `${language} ${key}`)
      }
      continue
    }
    const value = hindi[key]
    assert.equal(typeof value === 'string' && value.trim().length > 0, true, `Missing Hindi: ${key}`)
    assert.deepEqual(placeholders(value), placeholders(key), `Placeholder mismatch: ${key}`)
  }
})

run('UI requirements map to the pure functions', () => {
  const page = read('../src/pages/FixItGuide.jsx')
  assert.match(page, /detectIssues\(checkResults, checklist\)/)
  assert.match(page, /buildRoadmap\(serviceId, userDocuments, issues\)/)
  assert.match(page, /getNextAction\(roadmap\)/)
  assert.match(page, /getProgress\(roadmap\)/)
  assert.match(page, /<FixItProblemCard/)
  assert.match(page, /<FixItRoadmap/)
  assert.match(page, /<FixItNextAction/)
  assert.match(page, /type="checkbox"/)

  const card = read('../src/components/FixItProblemCard.jsx')
  assert.match(card, /t\('How to fix'\)/)
  assert.match(card, /<ol/)

  const roadmap = read('../src/components/FixItRoadmap.jsx')
  for (const status of ['Done', 'Needs fix', 'To get', 'Blocked']) {
    assert.match(roadmap, new RegExp(`label: '${status}'`))
  }

  const progress = read('../src/components/FixItNextAction.jsx')
  assert.match(progress, /role="progressbar"/)
  assert.match(progress, /t\('All documents ready'\)/)
})

run('Full UI data flow handles all-ready, one missing and several problems', () => {
  const allIds = buildRoadmap('pan', [], []).map((item) => item.documentId)

  const ready = detectIssues(null, { serviceId: 'pan', checkedIds: allIds })
  assert.deepEqual(ready, [])
  assert.deepEqual(getProgress(buildRoadmap('pan', allIds, ready)), {
    done: allIds.length,
    total: allIds.length,
    percent: 100,
  })
  assert.equal(getNextAction(buildRoadmap('pan', allIds, ready)), null)

  const withoutFirst = allIds.slice(1)
  const oneMissing = detectIssues(null, { serviceId: 'pan', checkedIds: withoutFirst })
  assert.equal(oneMissing.filter((issue) => issue.type === 'missing').length, 1)
  const oneRoadmap = buildRoadmap('pan', withoutFirst, oneMissing)
  assert.equal(getNextAction(oneRoadmap).documentId, allIds[0])

  const several = detectIssues(
    [
      { documentId: allIds[0], type: 'mismatch', status: 'mismatch' },
      { documentId: allIds[1], type: 'expired', status: 'expired' },
      { documentId: allIds[2], type: 'poor_quality', status: 'watch' },
    ],
    { serviceId: 'pan', checkedIds: allIds },
  )
  assert.equal(several.length, 3)
  assert.equal(several[0].severity, 'blocker')
  assert.equal(several[2].severity, 'warning')
  assert.equal(
    getProgress(buildRoadmap('pan', allIds, several)).percent,
    Math.round(((allIds.length - 3) / allIds.length) * 100),
  )
})

if (failures) {
  console.error(`\n${failures} Fix-It integration test(s) failed`)
  process.exit(1)
}

console.log('\nAll Fix-It Guide integration tests passed.')
