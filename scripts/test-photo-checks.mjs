// Tests for the Photo Quality Checker rules and checks (Feature 2).
// Run with: npm run test:photo-checks
// Uses only the recorded spec data and made-up numeric samples.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import {
  COLOUR_CHANNEL_THRESHOLD,
  DPI_EXACT_TOLERANCE,
  SUPPORTED_PHOTO_DOC_IDS,
  detectPhotoFormat,
  evaluatePhoto,
  formatFileSize,
  formatRatio,
  getDefaultMethod,
  getDocumentMethods,
  getManualSpecs,
  getMethod,
  getMethodSpecs,
  getMethodUnverified,
  hasColourFromPixels,
} from '../src/utils/photoChecks.js'

const photoSpecs = JSON.parse(
  readFileSync(new URL('../src/data/photoSpecs.json', import.meta.url), 'utf8'),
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

function isHttps(url) {
  return typeof url === 'string' && url.startsWith('https://')
}

function isIsoDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value))
  )
}

function checkStatus(result, id) {
  return result.checks.find((check) => check.id === id)?.status
}

function makePanDsc(overrides = {}) {
  return evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 350,
    height: 250,
    dpi: 200,
    hasColour: true,
    ...overrides,
  })
}

function makePanESign(overrides = {}) {
  return evaluatePhoto({
    docSpec: pan,
    methodId: 'online-esign',
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 250,
    height: 350,
    dpi: 150,
    ...overrides,
  })
}

function makeVoter(methodId, overrides = {}) {
  return evaluatePhoto({
    docSpec: voter,
    methodId,
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 450,
    height: 350,
    dpi: 72,
    hasColour: true,
    ...overrides,
  })
}

// --- Simple helpers --------------------------------------------------------

run('Format detection uses the MIME type, then the file extension', () => {
  assert.equal(detectPhotoFormat('image/jpeg', 'photo.bin'), 'JPEG')
  assert.equal(detectPhotoFormat('image/jpg', ''), 'JPEG')
  assert.equal(detectPhotoFormat('image/pjpeg', ''), 'JPEG')
  assert.equal(detectPhotoFormat('image/png', ''), 'PNG')
  assert.equal(detectPhotoFormat('image/webp', ''), 'WebP')
  assert.equal(detectPhotoFormat('image/heic', ''), 'HEIC')
  assert.equal(detectPhotoFormat('image/heif', ''), 'HEIC')

  assert.equal(detectPhotoFormat('', 'photo.JPG'), 'JPEG')
  assert.equal(detectPhotoFormat('application/octet-stream', 'photo.jpeg'), 'JPEG')
  assert.equal(detectPhotoFormat('', 'scan.png'), 'PNG')
  assert.equal(detectPhotoFormat('', 'scan.webp'), 'WebP')
  assert.equal(detectPhotoFormat('', 'scan.heic'), 'HEIC')
  assert.equal(detectPhotoFormat('', 'notes.txt'), 'Unknown')
  assert.equal(detectPhotoFormat(null, null), 'Unknown')
})

run('File size and ratio formatting handles small, KB and MB values', () => {
  assert.equal(formatFileSize(0), '0 B')
  assert.equal(formatFileSize(500), '500 B')
  assert.equal(formatFileSize(1024), '1 KB')
  assert.equal(formatFileSize(3584), '3.5 KB')
  assert.equal(formatFileSize(20480), '20 KB')
  assert.equal(formatFileSize(1024 * 1024), '1 MB')
  assert.equal(formatFileSize(5 * 1024 * 1024), '5 MB')
  assert.equal(formatFileSize(-1), '—')
  assert.equal(formatFileSize('abc'), '—')

  assert.equal(formatRatio(1.4), '1.40')
  assert.equal(formatRatio(4.5 / 3.5), '1.29')
  assert.equal(formatRatio(0), '—')
  assert.equal(formatRatio('abc'), '—')
})

// --- Spec data and methods -------------------------------------------------

run('Photo spec data has valid official methods, sources and dates', () => {
  assert.deepEqual(SUPPORTED_PHOTO_DOC_IDS, [
    'pan',
    'voter-id',
    'driving-licence',
    'passport',
    'ration-card',
    'bank-account',
  ])

  for (const docId of SUPPORTED_PHOTO_DOC_IDS) {
    const doc = photoSpecs.documents[docId]
    assert.ok(doc, docId)
    assert.equal(doc.id, docId)
    assert.equal(doc.verified, true)
    assert.ok(doc.name && doc.nameHi, `${docId} needs English and Hindi names`)
    assert.ok(isIsoDate(doc.lastChecked), `${docId} lastChecked`)

    assert.ok(Array.isArray(doc.sources) && doc.sources.length > 0)
    for (const source of doc.sources) {
      assert.ok(isHttps(source.url), `${docId} source url`)
      assert.ok(isIsoDate(source.checkedOn), `${docId} source date`)
    }

    assert.ok(Array.isArray(doc.methods) && doc.methods.length > 0)
    for (const method of doc.methods) {
      assert.ok(method.id && method.name && method.nameHi)
      assert.ok(Array.isArray(method.specIds) && method.specIds.length > 0)
      assert.ok(Array.isArray(method.unverifiedIds))

      for (const specId of method.specIds) {
        const spec = doc.specs.find((item) => item.id === specId)
        assert.ok(spec, `${docId} method ${method.id} missing spec ${specId}`)
        assert.equal(spec.verified, true, `${docId}.${specId} verified`)
        assert.ok(spec.label && spec.value, `${docId}.${specId} text`)
        assert.ok(isHttps(spec.source), `${docId}.${specId} source`)
        assert.ok(isIsoDate(spec.checkedOn), `${docId}.${specId} checkedOn`)
      }

      for (const unverifiedId of method.unverifiedIds) {
        const item = doc.unverified.find((entry) => entry.id === unverifiedId)
        assert.ok(item, `${docId} method ${method.id} missing unverified ${unverifiedId}`)
      }
    }

    for (const spec of doc.specs) {
      assert.equal(spec.verified, true)
      assert.ok(isHttps(spec.source), `${docId}.${spec.id} source`)
      assert.ok(isIsoDate(spec.checkedOn), `${docId}.${spec.id} checkedOn`)
    }

    for (const item of doc.unverified) {
      assert.equal(item.verified, false)
      assert.equal(item.status, 'Not verified')
      assert.equal(item.source, null)
      assert.ok(item.note && item.note.trim().length > 0)
      assert.ok(isIsoDate(item.checkedOn))
    }
  }
})

run('PAN and Voter ID expose the expected application methods', () => {
  assert.deepEqual(
    pan.methods.map((method) => method.id),
    ['form-49a', 'online-dsc', 'online-esign'],
  )
  assert.deepEqual(pan.methods[0].specIds, [
    'size',
    'photoType',
    'background',
    'copies',
    'stapling',
  ])
  assert.deepEqual(pan.methods[0].unverifiedIds, ['appearanceRules'])
  assert.deepEqual(pan.methods[1].specIds, ['onlineDscFile'])
  assert.deepEqual(pan.methods[1].unverifiedIds, ['appearanceRules'])
  assert.deepEqual(pan.methods[2].specIds, ['onlineESignFile'])
  assert.deepEqual(pan.methods[2].unverifiedIds, ['appearanceRules'])
  assert.notEqual(pan.unverified[0].affectsOverall, true)

  assert.deepEqual(
    voter.methods.map((method) => method.id),
    ['form-6-paper', 'form-6-online'],
  )
  assert.deepEqual(voter.methods[0].specIds, [
    'size',
    'photoType',
    'background',
    'view',
    'eyes',
    'faceEdges',
    'attach',
  ])
  assert.deepEqual(voter.methods[0].unverifiedIds, [])
  assert.deepEqual(voter.methods[1].specIds, [
    'size',
    'photoType',
    'background',
    'view',
    'eyes',
    'faceEdges',
  ])
  assert.deepEqual(voter.methods[1].unverifiedIds, ['onlineUploadLimits'])
  assert.equal(voter.unverified[0].affectsOverall, true)
})

run('Method helpers handle missing documents and fall back safely', () => {
  assert.deepEqual(getDocumentMethods(null), [])
  assert.equal(getDefaultMethod(null), null)
  assert.equal(getDefaultMethod(pan).id, 'form-49a')
  assert.equal(getMethod(pan, 'does-not-exist').id, 'form-49a')
  assert.equal(getMethod(null, 'online-dsc'), null)
  assert.deepEqual(getMethodSpecs(null, 'online-dsc'), [])
  assert.deepEqual(getMethodUnverified(null, 'online-dsc'), [])

  const fallbackDoc = {
    specs: [
      { id: 'a', verified: true },
      { id: 'b', verified: false },
    ],
    unverified: [{ id: 'u', verified: false }],
  }
  const methods = getDocumentMethods(fallbackDoc)
  assert.equal(methods.length, 1)
  assert.equal(methods[0].id, 'default')
  assert.deepEqual(methods[0].specIds, ['a', 'b'])
  assert.deepEqual(methods[0].unverifiedIds, ['u'])
  assert.equal(getDefaultMethod(fallbackDoc).id, 'default')
  assert.deepEqual(
    getMethodSpecs(fallbackDoc, 'missing').map((spec) => spec.id),
    ['a'],
  )
  assert.deepEqual(
    getMethodUnverified(fallbackDoc, 'missing').map((item) => item.id),
    ['u'],
  )
})

run('Manual self-check list includes only rules the browser cannot check', () => {
  const ids = (doc, methodId) =>
    getManualSpecs(doc, methodId).map((spec) => spec.id)

  assert.deepEqual(ids(pan, 'form-49a'), [
    'size',
    'photoType',
    'background',
    'copies',
    'stapling',
  ])
  assert.deepEqual(ids(pan, 'online-dsc'), [])
  assert.deepEqual(ids(pan, 'online-esign'), [])

  assert.deepEqual(ids(voter, 'form-6-paper'), [
    'size',
    'photoType',
    'background',
    'view',
    'eyes',
    'faceEdges',
    'attach',
  ])
  assert.deepEqual(ids(voter, 'form-6-online'), [
    'size',
    'photoType',
    'background',
    'view',
    'eyes',
    'faceEdges',
  ])

  for (const spec of getManualSpecs(voter, 'form-6-paper')) {
    assert.ok(isHttps(spec.source))
    assert.ok(isIsoDate(spec.checkedOn))
  }
})

// --- Colour sampling -------------------------------------------------------

run('Colour sampling detects colour, greyscale and transparent pixels', () => {
  assert.equal(hasColourFromPixels(null), null)
  assert.equal(hasColourFromPixels({}), null)
  assert.equal(hasColourFromPixels({ data: [] }), null)
  assert.equal(hasColourFromPixels({ data: [255, 255, 255, 255] }), false)

  const grey = new Uint8ClampedArray([
    250, 250, 250, 255, 120, 120, 120, 255, 0, 0, 0, 255,
  ])
  assert.equal(hasColourFromPixels({ data: grey }), false)
  assert.equal(hasColourFromPixels(grey), false)

  const red = new Uint8ClampedArray([255, 255, 255, 255, 220, 40, 40, 255])
  assert.equal(hasColourFromPixels({ data: red }), true)
  assert.equal(hasColourFromPixels(new Uint8ClampedArray([10, 180, 90, 255])), true)

  const spreadAtThreshold = new Uint8ClampedArray([
    100 + COLOUR_CHANNEL_THRESHOLD,
    100,
    100,
    255,
  ])
  const spreadBelowThreshold = new Uint8ClampedArray([
    100 + COLOUR_CHANNEL_THRESHOLD - 1,
    100,
    100,
    255,
  ])
  assert.equal(hasColourFromPixels(spreadAtThreshold), true)
  assert.equal(hasColourFromPixels(spreadBelowThreshold), false)

  // Transparent pixels are ignored, even if their RGB values are colourful.
  const transparentOnly = new Uint8ClampedArray([255, 0, 0, 0])
  assert.equal(hasColourFromPixels(transparentOnly), null)

  const transparentRedThenGrey = new Uint8ClampedArray([
    255, 0, 0, 0, 128, 128, 128, 255,
  ])
  assert.equal(hasColourFromPixels(transparentRedThenGrey), false)

  const transparentRedThenBlue = new Uint8ClampedArray([
    255, 0, 0, 0, 40, 80, 200, 255,
  ])
  assert.equal(hasColourFromPixels(transparentRedThenBlue), true)
})

// --- PAN: paper Form 49A/49AA ---------------------------------------------

run('PAN paper method checks colour and shape only', () => {
  const result = evaluatePhoto({
    docSpec: pan,
    methodId: 'form-49a',
    detectedFormat: 'JPEG',
    sizeBytes: 12000,
    width: 350,
    height: 250,
    dpi: null,
    hasColour: true,
  })

  assert.equal(result.docId, 'pan')
  assert.equal(result.methodId, 'form-49a')
  assert.equal(result.checkedOn, '2026-12-17')
  assert.equal(result.overall, 'pass')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  for (const check of result.checks) {
    assert.ok(isHttps(check.source))
    assert.ok(isIsoDate(check.checkedOn))
  }
  assert.deepEqual(result.meta, {
    format: 'JPEG',
    sizeBytes: 12000,
    width: 350,
    height: 250,
    dpi: null,
    hasColour: true,
  })

  assert.equal(result.unverified.length, 1)
  assert.equal(result.unverified[0].id, 'appearanceRules')
  assert.equal(result.unverified[0].verified, false)
  assert.equal(result.unverified[0].status, 'Not verified')
  assert.equal(result.unverified[0].affectsOverall, false)
  assert.equal(result.unverified[0].source, null)
})

// --- PAN: online with DSC --------------------------------------------------

run('PAN DSC method passes a matching photo', () => {
  const result = makePanDsc({ sizeBytes: 20480 })

  assert.equal(result.methodId, 'online-dsc')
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

  for (const check of result.checks) {
    assert.ok(isHttps(check.source), `${check.id} source`)
    assert.equal(check.checkedOn, '2026-12-17')
  }

  const format = result.checks.find((check) => check.id === 'format')
  assert.equal(format.actual, 'JPEG')
  assert.equal(format.expected, 'JPEG')

  const fileSize = result.checks.find((check) => check.id === 'fileSize')
  assert.equal(fileSize.actualBytes, 20480)
  assert.equal(fileSize.actualKb, 20)
  assert.equal(fileSize.limitKb, 20)

  const dpi = result.checks.find((check) => check.id === 'dpi')
  assert.equal(dpi.actualDpi, 200)
  assert.equal(dpi.ruleKind, 'exact')
  assert.equal(dpi.ruleValue, 200)

  const colour = result.checks.find((check) => check.id === 'colour')
  assert.equal(colour.detectedColour, true)

  const shape = result.checks.find((check) => check.id === 'shape')
  assert.equal(shape.officialSize, '3.5 cm × 2.5 cm')
  assert.equal(shape.officialRatio, 1.4)
  assert.equal(shape.orientationIssue, false)
  assert.equal(shape.differencePercent, 0)

  assert.equal(result.unverified.length, 1)
  assert.equal(result.unverified[0].id, 'appearanceRules')
  assert.equal(result.unverified[0].affectsOverall, false)
})

run('PAN DSC method flags wrong format, size, DPI and colour', () => {
  const result = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    mimeType: 'image/png',
    fileName: 'made-up-photo.png',
    sizeBytes: 20481,
    width: 385,
    height: 250,
    dpi: 96,
    hasColour: false,
  })

  assert.equal(result.overall, 'issue')
  assert.equal(result.meta.format, 'PNG')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['format', 'mismatch'],
      ['fileSize', 'mismatch'],
      ['dpi', 'mismatch'],
      ['colour', 'mismatch'],
      ['shape', 'mismatch'],
    ],
  )
  const format = result.checks.find((check) => check.id === 'format')
  assert.equal(format.actual, 'PNG')
  assert.equal(format.expected, 'JPEG')
  assert.equal(result.checks.find((check) => check.id === 'fileSize').actualKb, 20481 / 1024)
  assert.equal(result.checks.find((check) => check.id === 'shape').orientationIssue, false)
})

run('PAN DSC DPI accepts a small rounding tolerance and flags missing DPI', () => {
  const dpiAt = (dpi) =>
    makePanDsc({ dpi }).checks.find((check) => check.id === 'dpi')

  assert.equal(DPI_EXACT_TOLERANCE, 2)
  assert.equal(dpiAt(200).status, 'match')
  assert.equal(dpiAt(198).status, 'match')
  assert.equal(dpiAt(202).status, 'match')
  assert.equal(dpiAt(199.6).status, 'match')
  assert.equal(dpiAt(199.6).actualDpi, 200)
  assert.equal(dpiAt(197).status, 'mismatch')
  assert.equal(dpiAt(203).status, 'mismatch')

  for (const missing of [null, undefined, 0, -1, Number.NaN, 'abc']) {
    const check = dpiAt(missing)
    assert.equal(check.status, 'unknown', String(missing))
    assert.equal(check.actualDpi, null)
  }

  const result = makePanDsc({ dpi: null })
  assert.equal(checkStatus(result, 'dpi'), 'unknown')
  assert.equal(result.overall, 'review')
})

// --- PAN: online with scanned images through e-Sign ------------------------

run('PAN e-Sign method checks JPG, under-200 DPI, 50 KB and portrait shape', () => {
  const result = makePanESign({ sizeBytes: 51200 })

  assert.equal(result.methodId, 'online-esign')
  assert.equal(result.overall, 'pass')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['format', 'match'],
      ['fileSize', 'match'],
      ['dpi', 'match'],
      ['shape', 'match'],
    ],
  )

  const format = result.checks.find((check) => check.id === 'format')
  assert.equal(format.actual, 'JPEG')
  assert.equal(format.expected, 'JPG')

  const dpi = result.checks.find((check) => check.id === 'dpi')
  assert.equal(dpi.actualDpi, 150)
  assert.equal(dpi.ruleKind, 'maxExclusive')
  assert.equal(dpi.ruleValue, 200)

  const shape = result.checks.find((check) => check.id === 'shape')
  assert.equal(shape.officialSize, '3.5 cm (H) × 2.5 cm (W)')
  assert.equal(shape.orientationIssue, false)

  assert.equal(result.unverified.length, 1)
  assert.equal(result.unverified[0].affectsOverall, false)

  assert.equal(
    makePanESign({ dpi: 199 }).checks.find((check) => check.id === 'dpi').status,
    'match',
  )
  const at200 = makePanESign({ dpi: 200 })
  assert.equal(checkStatus(at200, 'dpi'), 'mismatch')
  assert.equal(at200.overall, 'issue')

  const tooBig = makePanESign({ sizeBytes: 51201 })
  assert.equal(checkStatus(tooBig, 'fileSize'), 'mismatch')
  assert.equal(tooBig.overall, 'issue')

  const wrongFormat = makePanESign({ detectedFormat: 'PNG' })
  assert.equal(checkStatus(wrongFormat, 'format'), 'mismatch')
  assert.equal(wrongFormat.overall, 'issue')
})

run('PAN e-Sign landscape photo gets a watch result for orientation', () => {
  const result = makePanESign({ width: 350, height: 250 })
  const shape = result.checks.find((check) => check.id === 'shape')

  assert.equal(shape.status, 'watch')
  assert.equal(shape.orientationExpected, 'portrait')
  assert.equal(shape.orientationIssue, true)
  assert.equal(shape.actualRatio, 1.4)
  assert.equal(result.overall, 'review')
})

// --- Voter ID --------------------------------------------------------------

run('Voter ID paper method checks colour and shape, including landscape photos', () => {
  const result = makeVoter('form-6-paper')
  assert.equal(result.overall, 'pass')
  assert.deepEqual(
    result.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(result.checks.find((check) => check.id === 'shape').officialSize, '4.5 cm × 3.5 cm')
  assert.equal(result.unverified.length, 0)

  // The official guideline does not give an orientation, so landscape is fine.
  const landscape = makeVoter('form-6-paper', { width: 350, height: 450 })
  assert.equal(landscape.overall, 'pass')
  assert.equal(checkStatus(landscape, 'shape'), 'match')

  const grey = makeVoter('form-6-paper', { hasColour: false })
  assert.equal(grey.overall, 'issue')
  assert.equal(checkStatus(grey, 'colour'), 'mismatch')

  const wrongShape = makeVoter('form-6-paper', { width: 350, height: 250 })
  assert.equal(wrongShape.overall, 'issue')
  assert.equal(checkStatus(wrongShape, 'shape'), 'mismatch')
})

run('Voter ID online method keeps overall result at review due to unverified limits', () => {
  const result = makeVoter('form-6-online')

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
  assert.equal(result.unverified[0].verified, false)
  assert.equal(result.unverified[0].status, 'Not verified')
  assert.equal(result.unverified[0].affectsOverall, true)
  assert.equal(result.unverified[0].source, null)
  assert.equal(result.unverified[0].checkedOn, '2026-12-17')
})

run('A mismatch still wins over unverified upload limits', () => {
  const result = makeVoter('form-6-online', { hasColour: false })
  assert.equal(result.overall, 'issue')
  assert.equal(checkStatus(result, 'colour'), 'mismatch')
  assert.equal(result.unverified[0].affectsOverall, true)
})

// --- Missing data, bad input and privacy ----------------------------------

run('Shape and colour checks return unknown when data is missing', () => {
  const result = makePanDsc({
    width: 0,
    height: 0,
    dpi: null,
    hasColour: null,
  })

  assert.equal(result.overall, 'review')
  assert.equal(checkStatus(result, 'dpi'), 'unknown')
  assert.equal(checkStatus(result, 'colour'), 'unknown')
  assert.equal(checkStatus(result, 'shape'), 'unknown')

  const shape = result.checks.find((check) => check.id === 'shape')
  assert.equal(shape.width, 0)
  assert.equal(shape.height, 0)
  assert.equal(shape.actualRatio, null)
  assert.equal(shape.officialSize, '3.5 cm × 2.5 cm')
  assert.equal(shape.orientationIssue, false)
  assert.equal(result.checks.find((check) => check.id === 'colour').detectedColour, null)
})

run('Invalid or empty input is handled safely and never mutates the spec', () => {
  const before = JSON.stringify(photoSpecs)

  assert.equal(evaluatePhoto(), null)
  assert.equal(evaluatePhoto({ docSpec: null }), null)

  const fallback = makePanDsc({ methodId: 'does-not-exist' })
  assert.equal(fallback.methodId, 'form-49a')
  assert.deepEqual(
    fallback.checks.map((check) => check.id),
    ['colour', 'shape'],
  )

  const emptyDoc = {
    id: 'empty',
    lastChecked: '2026-01-01',
    specs: [],
    unverified: [],
  }
  const empty = evaluatePhoto({ docSpec: emptyDoc, detectedFormat: 'JPEG' })
  assert.equal(empty.methodId, 'default')
  assert.equal(empty.overall, 'review')
  assert.deepEqual(empty.checks, [])
  assert.deepEqual(empty.unverified, [])

  const bad = evaluatePhoto({
    docSpec: pan,
    methodId: 'online-dsc',
    detectedFormat: 'PNG',
    sizeBytes: 'not-a-number',
    width: -5,
    height: null,
    dpi: 'abc',
    hasColour: 'maybe',
  })
  assert.equal(bad.meta.sizeBytes, 0)
  assert.equal(bad.meta.width, 0)
  assert.equal(bad.meta.height, 0)
  assert.equal(bad.meta.dpi, null)
  assert.equal(bad.meta.hasColour, null)
  assert.equal(checkStatus(bad, 'format'), 'mismatch')
  assert.equal(checkStatus(bad, 'fileSize'), 'match')
  assert.equal(checkStatus(bad, 'dpi'), 'unknown')
  assert.equal(checkStatus(bad, 'colour'), 'unknown')
  assert.equal(checkStatus(bad, 'shape'), 'unknown')
  assert.equal(bad.overall, 'issue')
  assert.equal(bad.unverified[0].id, 'appearanceRules')

  makePanDsc()
  makePanESign()
  makeVoter('form-6-paper')
  makeVoter('form-6-online')
  assert.equal(JSON.stringify(photoSpecs), before)
})

run('Results contain no photo file, preview URL or raw pixel data', () => {
  const result = makePanDsc()
  assert.deepEqual(Object.keys(result).sort(), [
    'checkedOn',
    'checks',
    'docId',
    'meta',
    'methodId',
    'overall',
    'unverified',
  ])
  assert.deepEqual(Object.keys(result.meta).sort(), [
    'dpi',
    'format',
    'hasColour',
    'height',
    'sizeBytes',
    'width',
  ])

  for (const check of result.checks) {
    for (const forbidden of ['fileName', 'file', 'previewUrl', 'bytes', 'pixels', 'data']) {
      assert.equal(forbidden in check, false, `${check.id} has ${forbidden}`)
    }
  }

  const serialised = JSON.stringify(result)
  assert.doesNotMatch(serialised, /blob:|data:image|previewUrl|fileName|made-up-photo/i)
})

// --- Additional document coverage -----------------------------------------

const EXPANDED_PHOTO_DOC_IDS = [
  'driving-licence',
  'passport',
  'ration-card',
  'bank-account',
]

run('Additional photo spec documents keep valid methods, sources and dates', () => {
  for (const docId of EXPANDED_PHOTO_DOC_IDS) {
    const doc = photoSpecs.documents[docId]
    assert.ok(doc, `${docId} exists`)
    assert.equal(doc.id, docId)
    assert.equal(doc.verified, true)
    assert.ok(doc.name && doc.nameHi, `${docId} needs English and Hindi names`)
    assert.ok(isIsoDate(doc.lastChecked), `${docId} lastChecked`)

    assert.ok(Array.isArray(doc.sources) && doc.sources.length > 0)
    for (const source of doc.sources) {
      assert.ok(isHttps(source.url), `${docId} source url`)
      assert.ok(isIsoDate(source.checkedOn), `${docId} source date`)
    }

    assert.ok(Array.isArray(doc.methods) && doc.methods.length > 0)
    for (const method of doc.methods) {
      assert.ok(method.id && method.name && method.nameHi)
      assert.ok(Array.isArray(method.specIds) && method.specIds.length > 0)
      assert.ok(Array.isArray(method.unverifiedIds))

      for (const specId of method.specIds) {
        const spec = doc.specs.find((item) => item.id === specId)
        assert.ok(spec, `${docId} method ${method.id} missing spec ${specId}`)
        assert.equal(spec.verified, true, `${docId}.${specId} verified`)
        assert.ok(spec.label && spec.value, `${docId}.${specId} text`)
        assert.ok(isHttps(spec.source), `${docId}.${specId} source`)
        assert.ok(isIsoDate(spec.checkedOn), `${docId}.${specId} checkedOn`)
      }

      for (const unverifiedId of method.unverifiedIds) {
        const item = doc.unverified.find((entry) => entry.id === unverifiedId)
        assert.ok(item, `${docId} method ${method.id} missing unverified ${unverifiedId}`)
      }
    }

    for (const spec of doc.specs) {
      assert.equal(spec.verified, true)
      assert.ok(isHttps(spec.source), `${docId}.${spec.id} source`)
      assert.ok(isIsoDate(spec.checkedOn), `${docId}.${spec.id} checkedOn`)
    }

    for (const item of doc.unverified) {
      assert.equal(item.verified, false)
      assert.equal(item.status, 'Not verified')
      assert.equal(item.source, null)
      assert.ok(item.note && item.note.trim().length > 0)
      assert.ok(isIsoDate(item.checkedOn))
    }
  }
})

run('Additional photo specs use the verified official limits', () => {
  const driving = photoSpecs.documents['driving-licence']
  assert.deepEqual(
    driving.methods.map((method) => method.id),
    ['sarathi-online', 'form-2-paper'],
  )
  const drivingSize = driving.specs.find((spec) => spec.id === 'size')
  assert.equal(drivingSize.heightCm, 4.5)
  assert.equal(drivingSize.widthCm, 3.5)
  assert.equal(driving.specs.find((spec) => spec.id === 'uploadFile').fileFormat, 'JPG')
  assert.match(
    driving.specs.find((spec) => spec.id === 'form2Photo').value,
    /50 KB/,
  )

  const passport = photoSpecs.documents.passport
  assert.deepEqual(
    passport.methods.map((method) => method.id),
    ['psk-popsK', 'minor-under-4', 'dpc-spc-csc', 'icao-photo'],
  )
  assert.equal(passport.specs.find((spec) => spec.id === 'minorSize').heightCm, 4.5)
  assert.equal(passport.specs.find((spec) => spec.id === 'minorSize').widthCm, 3.5)
  assert.equal(passport.specs.find((spec) => spec.id === 'dpcSize').heightCm, 4.5)
  assert.equal(passport.specs.find((spec) => spec.id === 'dpcSize').widthCm, 3.5)
  assert.equal(
    passport.specs.find((spec) => spec.id === 'icaoSize').value,
    '630 × 810 pixels',
  )

  const ration = photoSpecs.documents['ration-card']
  assert.deepEqual(
    ration.methods.map((method) => method.id),
    ['rcms-new-card', 'rcms-member-modify'],
  )
  assert.equal(
    ration.specs.find((spec) => spec.id === 'newCardPhotoFile').maxFileSizeKb,
    20,
  )
  assert.equal(
    ration.specs.find((spec) => spec.id === 'memberPhotoFile').maxFileSizeKb,
    100,
  )

  const bank = photoSpecs.documents['bank-account']
  assert.deepEqual(
    bank.methods.map((method) => method.id),
    ['bank-kyc'],
  )
  assert.match(
    bank.specs.find((spec) => spec.id === 'recentPhotograph').value,
    /recent photograph/i,
  )
  assert.match(
    bank.specs.find((spec) => spec.id === 'smallAccountPhotograph').value,
    /Self-attested photograph/,
  )
})

run('Additional documents evaluate sample photos against their verified rules', () => {
  const driving = photoSpecs.documents['driving-licence']
  const online = evaluatePhoto({
    docSpec: driving,
    methodId: 'sarathi-online',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 350,
    height: 450,
    dpi: 300,
    hasColour: true,
  })
  assert.equal(online.docId, 'driving-licence')
  assert.deepEqual(
    online.checks.map((check) => [check.id, check.status]),
    [
      ['format', 'match'],
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(online.overall, 'review')
  assert.equal(online.unverified[0].id, 'form2SizeConflict')
  assert.equal(online.unverified[0].affectsOverall, true)
  assert.deepEqual(
    getManualSpecs(driving, 'sarathi-online').map((spec) => spec.id),
    [
      'photoType',
      'background',
      'view',
      'glasses',
      'headwear',
      'size',
      'resolution',
      'uploadFile',
    ],
  )

  const paper = evaluatePhoto({
    docSpec: driving,
    methodId: 'form-2-paper',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 350,
    height: 450,
    hasColour: true,
  })
  assert.deepEqual(paper.checks, [])
  assert.equal(paper.overall, 'review')
  assert.deepEqual(
    getManualSpecs(driving, 'form-2-paper').map((spec) => spec.id),
    ['form2Photo'],
  )

  const passport = photoSpecs.documents.passport
  const minor = evaluatePhoto({
    docSpec: passport,
    methodId: 'minor-under-4',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 350,
    height: 450,
    hasColour: true,
  })
  assert.deepEqual(
    minor.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(minor.overall, 'pass')

  const dpc = evaluatePhoto({
    docSpec: passport,
    methodId: 'dpc-spc-csc',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 350,
    height: 450,
    hasColour: true,
  })
  assert.deepEqual(
    dpc.checks.map((check) => [check.id, check.status]),
    [
      ['colour', 'match'],
      ['shape', 'match'],
    ],
  )
  assert.equal(dpc.overall, 'pass')

  const icao = evaluatePhoto({
    docSpec: passport,
    methodId: 'icao-photo',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 630,
    height: 810,
    hasColour: true,
  })
  assert.deepEqual(
    icao.checks.map((check) => [check.id, check.status]),
    [['colour', 'match']],
  )
  assert.equal(icao.overall, 'review')
  assert.equal(icao.unverified[0].id, 'icaoUploadLimits')

  const psk = evaluatePhoto({
    docSpec: passport,
    methodId: 'psk-popsK',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 350,
    height: 450,
    hasColour: true,
  })
  assert.deepEqual(psk.checks, [])
  assert.equal(psk.overall, 'review')
  assert.deepEqual(
    getManualSpecs(passport, 'psk-popsK').map((spec) => spec.id),
    ['centrePhoto'],
  )

  const ration = photoSpecs.documents['ration-card']
  const newCard = evaluatePhoto({
    docSpec: ration,
    methodId: 'rcms-new-card',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 200,
    height: 250,
    hasColour: true,
  })
  assert.deepEqual(
    newCard.checks.map((check) => [check.id, check.status]),
    [['fileSize', 'match']],
  )
  assert.equal(newCard.overall, 'review')

  const newCardTooBig = evaluatePhoto({
    docSpec: ration,
    methodId: 'rcms-new-card',
    detectedFormat: 'JPEG',
    sizeBytes: 25000,
    width: 200,
    height: 250,
    hasColour: true,
  })
  assert.equal(checkStatus(newCardTooBig, 'fileSize'), 'mismatch')
  assert.equal(newCardTooBig.overall, 'issue')

  const member = evaluatePhoto({
    docSpec: ration,
    methodId: 'rcms-member-modify',
    detectedFormat: 'PNG',
    sizeBytes: 100 * 1024,
    width: 200,
    height: 250,
    hasColour: true,
  })
  assert.deepEqual(
    member.checks.map((check) => [check.id, check.status]),
    [['fileSize', 'match']],
  )
  assert.equal(member.overall, 'review')

  const memberTooBig = evaluatePhoto({
    docSpec: ration,
    methodId: 'rcms-member-modify',
    detectedFormat: 'PNG',
    sizeBytes: 110000,
    width: 200,
    height: 250,
    hasColour: true,
  })
  assert.equal(checkStatus(memberTooBig, 'fileSize'), 'mismatch')
  assert.equal(memberTooBig.overall, 'issue')

  const bank = photoSpecs.documents['bank-account']
  const bankResult = evaluatePhoto({
    docSpec: bank,
    methodId: 'bank-kyc',
    detectedFormat: 'JPEG',
    sizeBytes: 15000,
    width: 200,
    height: 250,
    hasColour: true,
  })
  assert.deepEqual(bankResult.checks, [])
  assert.equal(bankResult.overall, 'review')
  assert.equal(bankResult.unverified[0].id, 'bankPhotoDetails')
  assert.deepEqual(
    getManualSpecs(bank, 'bank-kyc').map((spec) => spec.id),
    ['recentPhotograph', 'smallAccountPhotograph'],
  )
})

if (failures) {
  console.error(`\n${failures} photo-check test(s) failed`)
  process.exit(1)
}

console.log('\nAll photo-check tests passed.')
