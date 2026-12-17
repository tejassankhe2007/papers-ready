// End-to-end tests for the Photo Quality Checker (Feature 2).
// Run with: npm run test:photo-integration
// Uses tiny made-up image headers and recorded official spec data only.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { UI_STRINGS } from '../src/i18n/translations.js'
import { hindi } from '../src/language.js'
import { readImageDpi } from '../src/utils/imageDpi.js'
import { wasReloaded } from '../src/utils/pageReload.js'
import {
  evaluatePhoto,
  getManualSpecs,
} from '../src/utils/photoChecks.js'

const here = dirname(fileURLToPath(import.meta.url))
const photoSpecs = JSON.parse(
  readFileSync(join(here, '../src/data/photoSpecs.json'), 'utf8'),
)
const pan = photoSpecs.documents.pan
const voter = photoSpecs.documents['voter-id']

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

function u16be(value) {
  return [(value >> 8) & 0xff, value & 0xff]
}

function u32be(value) {
  return [
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ]
}

function ascii(text) {
  return [...text].map((character) => character.charCodeAt(0))
}

function bytes(...parts) {
  return Uint8Array.from(parts.flat(Infinity))
}

function makeJfifJpeg(dpi) {
  const payload = [
    ...ascii('JFIF\0'),
    1,
    1,
    1,
    ...u16be(dpi),
    ...u16be(dpi),
    0,
    0,
  ]
  const segment = [0xff, 0xe0, ...u16be(payload.length + 2), ...payload]
  return bytes([0xff, 0xd8], segment, [0xff, 0xd9])
}

function pngChunk(type, data) {
  return [...u32be(data.length), ...ascii(type), ...data, 0, 0, 0, 0]
}

function makePng(pixelsPerMetre) {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
  const ihdr = pngChunk('IHDR', [0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0])
  const phys = pngChunk('pHYs', [
    ...u32be(pixelsPerMetre),
    ...u32be(pixelsPerMetre),
    1,
  ])
  const idat = pngChunk('IDAT', [0])
  const iend = pngChunk('IEND', [])
  return bytes(signature, ihdr, phys, idat, iend)
}

// --- Full flow: file bytes -> DPI reader -> evaluator ----------------------

run('Full flow: 200 DPI JFIF JPEG passes PAN DSC', () => {
  const fileBytes = makeJfifJpeg(200)
  const dpi = readImageDpi(fileBytes)
  assert.equal(dpi, 200)

  const result = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    detectedFormat: 'JPEG',
    sizeBytes: fileBytes.length,
    width: 350,
    height: 250,
    dpi,
    hasColour: true,
  })

  assert.equal(result.overall, 'pass')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['format', 'match'],
      ['fileSize', 'match'],
      ['dpi', 'match'],
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(result.checks.find((check) => check.id === 'dpi').actualDpi, 200)
})

run('Full flow: 96 DPI JPEG gives a Fix-needed result for PAN DSC', () => {
  const fileBytes = makeJfifJpeg(96)
  const dpi = readImageDpi(fileBytes)
  assert.equal(dpi, 96)

  const result = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    detectedFormat: 'JPEG',
    sizeBytes: fileBytes.length,
    width: 350,
    height: 250,
    dpi,
    hasColour: true,
  })

  assert.equal(result.overall, 'issue')
  assert.equal(
    result.checks.find((check) => check.id === 'dpi').status,
    'mismatch',
  )
  assert.equal(result.meta.dpi, 96)
})

run('Full flow: PNG with matching DPI still fails the JPEG-only format', () => {
  const dscBytes = makePng(7874)
  const dscDpi = readImageDpi(dscBytes)
  assert.equal(dscDpi, 200)

  const dscResult = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    detectedFormat: 'PNG',
    sizeBytes: dscBytes.length,
    width: 350,
    height: 250,
    dpi: dscDpi,
    hasColour: true,
  })
  assert.equal(dscResult.overall, 'issue')
  assert.equal(
    dscResult.checks.find((check) => check.id === 'format').status,
    'mismatch',
  )
  assert.equal(
    dscResult.checks.find((check) => check.id === 'dpi').status,
    'match',
  )

  const esignBytes = makePng(5906)
  const esignDpi = readImageDpi(esignBytes)
  assert.equal(esignDpi, 150)

  const esignResult = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-esign',
    detectedFormat: 'PNG',
    sizeBytes: esignBytes.length,
    width: 250,
    height: 350,
    dpi: esignDpi,
  })
  assert.equal(esignResult.overall, 'issue')
  assert.equal(
    esignResult.checks.find((check) => check.id === 'format').status,
    'mismatch',
  )
  assert.equal(
    esignResult.checks.find((check) => check.id === 'dpi').status,
    'match',
  )
})

run('Full flow: PAN paper method leaves paper rules as manual self-checks', () => {
  const result = evaluatePhoto({
    docSpec: pan,
    methodId: 'form-49a',
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 350,
    height: 250,
    hasColour: true,
  })

  assert.equal(result.overall, 'pass')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(result.unverified[0].id, 'appearanceRules')
  assert.equal(result.unverified[0].affectsOverall, false)

  const manual = getManualSpecs(pan, 'form-49a')
  assert.deepEqual(
    manual.map((spec) => spec.id),
    ['size', 'photoType', 'background', 'copies', 'stapling'],
  )
  for (const spec of manual) {
    assert.ok(spec.source.startsWith('https://'))
    assert.equal(spec.checkedOn, '2026-12-17')
  }
})

run('Full flow: Voter ID online photo with all checks matched stays at Check again', () => {
  const result = evaluatePhoto({
    docSpec: voter,
    methodId: 'form-6-online',
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 450,
    height: 350,
    dpi: 72,
    hasColour: true,
  })

  assert.equal(result.overall, 'review')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(result.unverified.length, 1)
  assert.equal(result.unverified[0].id, 'onlineUploadLimits')
  assert.equal(result.unverified[0].affectsOverall, true)
})

// --- Page reload helper ----------------------------------------------------

run('Reload detection reads navigation timing without storage', () => {
  const originalDescriptor = Object.getOwnPropertyDescriptor(
    globalThis,
    'performance',
  )

  function setPerformance(value) {
    Object.defineProperty(globalThis, 'performance', {
      value,
      configurable: true,
      writable: true,
    })
  }

  try {
    setPerformance({ getEntriesByType: () => [{ type: 'reload' }] })
    assert.equal(wasReloaded(), true)

    setPerformance({ getEntriesByType: () => [{ type: 'navigate' }] })
    assert.equal(wasReloaded(), false)

    setPerformance({ getEntriesByType: () => [] })
    assert.equal(wasReloaded(), false)

    setPerformance({
      getEntriesByType: () => {
        throw new Error('navigation timing unavailable')
      },
    })
    assert.equal(wasReloaded(), false)

    setPerformance(undefined)
    assert.equal(wasReloaded(), false)
  } finally {
    if (originalDescriptor) {
      Object.defineProperty(globalThis, 'performance', originalDescriptor)
    } else {
      delete globalThis.performance
    }
  }
})

// --- Privacy and session guards -------------------------------------------

run('Photo files never touch browser storage, cookies, network or URL params', () => {
  const featureFiles = [
    '../src/context/CheckSessionProvider.jsx',
    '../src/context/useCheckSession.js',
    '../src/pages/PhotoCheck.jsx',
    '../src/components/PhotoResult.jsx',
    '../src/components/PhotoSpecList.jsx',
    '../src/utils/photoChecks.js',
    '../src/utils/imageDpi.js',
    '../src/utils/pageReload.js',
    '../src/data/photoSpecs.json',
  ]

  for (const relativePath of featureFiles) {
    const source = readFileSync(join(here, relativePath), 'utf8')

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
})

run('Photo session keeps result metadata only, never the preview or file', () => {
  const provider = readFileSync(
    join(here, '../src/context/CheckSessionProvider.jsx'),
    'utf8',
  )

  assert.match(provider, /const \[photoResult, setPhotoResult\] = useState\(null\)/)
  assert.doesNotMatch(
    provider,
    /previewUrl|createObjectURL|revokeObjectURL|arrayBuffer|FileReader/i,
  )
})

// --- Translation key guard -------------------------------------------------

const DYNAMIC_TRANSLATION_KEYS = [
  // Status labels and check titles in PhotoResult.jsx
  'Match',
  'Watch out',
  'Mismatch',
  'Not verified',
  'Could not check',
  'File format',
  'File size',
  'Photo DPI',
  'Colour photo',
  'Photo shape',
  // Overall result labels and messages in PhotoResult.jsx
  'Looks okay',
  'These checked details look okay.',
  'Check again',
  'Some items need a second look.',
  'Fix needed',
  'This photo needs a fix before uploading.',
  // Error messages passed to t(error) in PhotoCheck.jsx
  'Please choose a photo file (JPEG, PNG or WebP).',
  'This file is larger than 20 MB. Please choose a smaller photo.',
  'We could not open this image. Please choose a JPG, PNG or WebP photo.',
]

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

run('Every Feature 2 translation key exists in Hindi with matching placeholders', () => {
  const sourceFiles = [
    '../src/pages/PhotoCheck.jsx',
    '../src/components/PhotoResult.jsx',
    '../src/components/PhotoSpecList.jsx',
  ]
  const keys = new Set(DYNAMIC_TRANSLATION_KEYS)

  for (const relativePath of sourceFiles) {
    const source = readFileSync(join(here, relativePath), 'utf8')
    for (const key of extractTranslationCalls(source)) keys.add(key)
  }

  assert.ok(keys.size > 40, `Expected many translation keys, found ${keys.size}`)
  assert.ok(keys.has('Maximum {limit} KB'))
  assert.ok(
    keys.has(
      'The official size is {height} cm high × {width} cm wide. Rotate or crop the photo to portrait.',
    ),
  )

  for (const key of keys) {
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

  for (const language of ['en', 'hi']) {
    const value = UI_STRINGS[language]?.['common.photoCheck']
    assert.equal(
      typeof value === 'string' && value.trim().length > 0,
      true,
      `Missing ${language} translation: common.photoCheck`,
    )
  }
})

if (failures) {
  console.error(`\n${failures} photo integration test(s) failed`)
  process.exit(1)
}

console.log('\nAll Photo Quality Checker integration tests passed.')
