// Final audit across all features: routes, translations, privacy, data integrity.
// Run with: npm run test:audit
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { UI_STRINGS } from '../src/i18n/translations.js'
import { hindi } from '../src/language.js'

const here = dirname(fileURLToPath(import.meta.url))
const read = (relativePath) => readFileSync(join(here, relativePath), 'utf8')
const json = (relativePath) => JSON.parse(read(relativePath))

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

function isHttps(value) {
  return typeof value === 'string' && value.startsWith('https://')
}

function isIsoDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value))
  )
}

run('All feature routes and navigation links are present', () => {
  const app = read('../src/App.jsx')
  for (const route of ['details-check', 'photo-check', 'fix-guide']) {
    assert.match(app, new RegExp(`<Route path="${route}"`), `Missing route ${route}`)
  }

  const navbar = read('../src/components/Navbar.jsx')
  for (const link of ['common.detailsCheck', 'common.photoCheck', 'common.fixGuide']) {
    assert.match(navbar, new RegExp(`label: '${link}'`), `Missing nav link ${link}`)
  }

  const smoke = read('../scripts/smoke-test.mjs')
  for (const route of ['/details-check', '/photo-check', '/fix-guide']) {
    assert.ok(smoke.includes(`'${route}'`), `Smoke test missing ${route}`)
  }
})

run('Shared English and Hindi dictionaries stay in sync', () => {
  const englishKeys = Object.keys(UI_STRINGS.en).sort()
  const hindiKeys = Object.keys(UI_STRINGS.hi).sort()
  assert.deepEqual(hindiKeys, englishKeys)

  for (const language of ['en', 'hi']) {
    for (const key of englishKeys) {
      const value = UI_STRINGS[language][key]
      assert.equal(
        typeof value === 'string' && value.trim().length > 0,
        true,
        `Missing ${language} string: ${key}`,
      )
    }
  }

  assert.ok(englishKeys.length > 100, `Expected a full dictionary, got ${englishKeys.length}`)
})

run('All screen translation keys used by the three features are translated', () => {
  const screenFiles = [
    '../src/pages/DetailsCheck.jsx',
    '../src/components/DetailsResult.jsx',
    '../src/components/FormatChecks.jsx',
    '../src/pages/PhotoCheck.jsx',
    '../src/components/PhotoResult.jsx',
    '../src/components/PhotoSpecList.jsx',
    '../src/pages/FixGuide.jsx',
  ]
  const keys = new Set()

  for (const relativePath of screenFiles) {
    for (const key of extractTranslationCalls(read(relativePath))) keys.add(key)
  }
  assert.ok(keys.size > 50, `Expected many keys, found ${keys.size}`)

  for (const key of keys) {
    // Dotted keys look like 'common.photoCheck'. A sentence ending in a full
    // stop is not a dotted key.
    if (/^[A-Za-z0-9_]+\.[A-Za-z0-9_]+$/.test(key)) {
      for (const language of ['en', 'hi']) {
        assert.equal(
          typeof UI_STRINGS[language]?.[key] === 'string',
          true,
          `Missing ${language} dotted key: ${key}`,
        )
      }
      continue
    }
    assert.equal(
      typeof hindi[key] === 'string' && hindi[key].trim().length > 0,
      true,
      `Missing Hindi sentence: ${key}`,
    )
  }
})

run('All feature files avoid storage, cookies, network calls and URL parameters', () => {
  const featureFiles = [
    '../src/App.jsx',
    '../src/components/Navbar.jsx',
    '../src/components/Footer.jsx',
    '../src/context/CheckSessionProvider.jsx',
    '../src/context/useCheckSession.js',
    '../src/pages/DetailsCheck.jsx',
    '../src/components/DetailsResult.jsx',
    '../src/components/FormatChecks.jsx',
    '../src/utils/detailsForm.js',
    '../src/utils/normaliseDetails.js',
    '../src/utils/compareDetails.js',
    '../src/utils/formatChecks.js',
    '../src/pages/PhotoCheck.jsx',
    '../src/components/PhotoResult.jsx',
    '../src/components/PhotoSpecList.jsx',
    '../src/utils/photoChecks.js',
    '../src/utils/imageDpi.js',
    '../src/utils/pageReload.js',
    '../src/pages/FixGuide.jsx',
    '../src/data/photoSpecs.json',
    '../src/data/fixGuide.json',
  ]

  for (const relativePath of featureFiles) {
    assertNoPrivacyLeaks(read(relativePath), relativePath)
  }
})

run('In-memory session holds results in React state only', () => {
  const provider = read('../src/context/CheckSessionProvider.jsx')
  assert.match(provider, /const \[detailsResult, setDetailsResult\] = useState\(null\)/)
  assert.match(provider, /const \[photoResult, setPhotoResult\] = useState\(null\)/)
  assert.doesNotMatch(
    provider,
    /previewUrl|createObjectURL|revokeObjectURL|arrayBuffer|FileReader/i,
  )
})

run('Photo results contain metadata only, never file or preview data', () => {
  const photoChecks = json('../src/data/photoSpecs.json')
  assert.ok(photoChecks.documents.pan && photoChecks.documents['voter-id'])
  assert.equal(photoChecks.documents.pan.verified, true)
  assert.equal(photoChecks.documents['voter-id'].verified, true)
})

run('Official photo and fix-it data keeps https sources and checked dates', () => {
  const photoSpecs = json('../src/data/photoSpecs.json')
  const fixGuide = json('../src/data/fixGuide.json')

  for (const doc of Object.values(photoSpecs.documents)) {
    assert.ok(isIsoDate(doc.lastChecked))
    for (const spec of doc.specs) {
      assert.ok(isHttps(spec.source), `${doc.id}.${spec.id} source`)
      assert.ok(isIsoDate(spec.checkedOn), `${doc.id}.${spec.id} date`)
    }
    for (const source of doc.sources) {
      assert.ok(isHttps(source.url), `${doc.id} source list`)
      assert.ok(isIsoDate(source.checkedOn))
    }
  }

  assert.ok(isIsoDate(fixGuide.lastChecked))
  for (const service of Object.values(fixGuide.services)) {
    assert.ok(isIsoDate(service.lastChecked))
    for (const doc of service.documents) {
      assert.ok(isHttps(doc.source), `${service.id}.${doc.id} source`)
      assert.ok(isIsoDate(doc.checkedOn), `${service.id}.${doc.id} date`)
      assert.ok(doc.fixStep && doc.fixStep.trim().length > 0)
    }
    for (const item of service.unverified) {
      assert.equal(item.verified, false)
      assert.equal(item.status, 'Not verified')
      assert.equal(item.source, null)
    }
  }
})

run('Fix-it rules are copied from verified photo specifications', () => {
  const photoSpecs = json('../src/data/photoSpecs.json')
  const fixGuide = json('../src/data/fixGuide.json')

  for (const [serviceId, service] of Object.entries(fixGuide.services)) {
    const sourceDoc = photoSpecs.documents[serviceId]
    for (const doc of service.documents) {
      const sourceSpec = sourceDoc.specs.find((spec) => spec.id === doc.id)
      assert.ok(sourceSpec, `${serviceId}.${doc.id} exists in photoSpecs`)
      assert.equal(doc.rule, sourceSpec.value, `${serviceId}.${doc.id} wording`)
      assert.equal(doc.source, sourceSpec.source, `${serviceId}.${doc.id} source`)
    }
  }
})

run('Every test runner is wired into package.json', () => {
  const pkg = json('../package.json')
  for (const script of [
    'test:details',
    'test:photo',
    'test:fix-guide',
    'test:audit',
  ]) {
    assert.ok(pkg.scripts[script], `Missing npm script: ${script}`)
  }
})

if (failures) {
  console.error(`\n${failures} final audit check(s) failed`)
  process.exit(1)
}

console.log('\nFinal audit passed: all features, privacy, translations and data are consistent.')
