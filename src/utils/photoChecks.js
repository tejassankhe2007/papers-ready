// Pure helpers for the Photo Quality Checker.
// All checks run in the browser on the chosen file's metadata. Nothing is
// uploaded, logged or stored.

export const MAX_BROWSER_FILE_BYTES = 20 * 1024 * 1024
export const SHAPE_MATCH_TOLERANCE = 0.02
export const SHAPE_WATCH_TOLERANCE = 0.05
export const COLOUR_CHANNEL_THRESHOLD = 24
export const DPI_EXACT_TOLERANCE = 2
export const SUPPORTED_PHOTO_DOC_IDS = [
  'pan',
  'voter-id',
  'driving-licence',
  'passport',
  'ration-card',
  'bank-account',
]

const CHECK_ORDER = ['format', 'fileSize', 'dpi', 'colour', 'shape']
const FILE_UPLOAD_SPEC_IDS = new Set(['onlineDscFile', 'onlineESignFile'])

/** Best-effort display label from the MIME type, then the file extension. */
export function detectPhotoFormat(mimeType = '', fileName = '') {
  const mime = String(mimeType ?? '').toLowerCase().trim()
  if (mime === 'image/jpeg' || mime === 'image/jpg' || mime === 'image/pjpeg') {
    return 'JPEG'
  }
  if (mime === 'image/png') return 'PNG'
  if (mime === 'image/webp') return 'WebP'
  if (mime === 'image/heic' || mime === 'image/heif') return 'HEIC'

  const name = String(fileName ?? '').toLowerCase().trim()
  const extension = name.includes('.') ? name.split('.').pop() : ''
  if (extension === 'jpg' || extension === 'jpeg') return 'JPEG'
  if (extension === 'png') return 'PNG'
  if (extension === 'webp') return 'WebP'
  if (extension === 'heic' || extension === 'heif') return 'HEIC'
  return 'Unknown'
}

export function formatFileSize(bytes) {
  const value = Number(bytes)
  if (!Number.isFinite(value) || value < 0) return '—'
  if (value < 1024) return `${Math.round(value)} B`

  const kb = value / 1024
  if (kb < 100) {
    return `${kb.toFixed(1).replace(/\.0$/, '')} KB`
  }
  if (kb < 1024) {
    return `${Math.round(kb)} KB`
  }

  const mb = kb / 1024
  return `${mb.toFixed(2).replace(/\.?0+$/, '')} MB`
}

export function formatRatio(ratio) {
  const value = Number(ratio)
  if (!Number.isFinite(value) || value <= 0) return '—'
  return value.toFixed(2)
}

// --- Application methods ---------------------------------------------------

export function getDocumentMethods(docSpec) {
  if (!docSpec) return []
  const declared = Array.isArray(docSpec.methods)
    ? docSpec.methods.filter((method) => method && typeof method.id === 'string')
    : []

  if (declared.length > 0) return declared

  return [
    {
      id: 'default',
      name: '',
      nameHi: '',
      specIds: (docSpec.specs ?? []).map((spec) => spec.id),
      unverifiedIds: (docSpec.unverified ?? []).map((item) => item.id),
    },
  ]
}

export function getDefaultMethod(docSpec) {
  return getDocumentMethods(docSpec)[0] ?? null
}

export function getMethod(docSpec, methodId) {
  const methods = getDocumentMethods(docSpec)
  return (
    methods.find((method) => method.id === methodId) ?? methods[0] ?? null
  )
}

export function getMethodSpecs(docSpec, methodId) {
  const method = getMethod(docSpec, methodId)
  if (!method) return []
  const ids = new Set(method.specIds ?? [])
  return (docSpec.specs ?? []).filter(
    (spec) => spec.verified === true && ids.has(spec.id),
  )
}

export function getMethodUnverified(docSpec, methodId) {
  const method = getMethod(docSpec, methodId)
  if (!method) return []
  const ids = new Set(method.unverifiedIds ?? [])
  return (docSpec.unverified ?? []).filter(
    (item) => item.verified === false && ids.has(item.id),
  )
}

/** Verified rules that the browser cannot check and the user must check. */
export function getManualSpecs(docSpec, methodId) {
  return getMethodSpecs(docSpec, methodId).filter(
    (spec) => !FILE_UPLOAD_SPEC_IDS.has(spec.id),
  )
}

// --- Photo analysis helpers ------------------------------------------------

/**
 * Look at a small sample of pixels to see whether any colour information is
 * present. Fully transparent pixels are skipped. Returns true, false, or null
 * when there are no pixels to inspect.
 */
export function hasColourFromPixels(pixelData) {
  if (!pixelData) return null
  const data = pixelData.data ?? pixelData
  if (!data || typeof data.length !== 'number' || data.length < 4) return null

  let sawOpaquePixel = false
  for (let index = 0; index + 3 < data.length; index += 4) {
    if (data[index + 3] === 0) continue
    sawOpaquePixel = true
    const red = data[index]
    const green = data[index + 1]
    const blue = data[index + 2]
    const spread =
      Math.max(red, green, blue) - Math.min(red, green, blue)
    if (spread >= COLOUR_CHANNEL_THRESHOLD) return true
  }

  return sawOpaquePixel ? false : null
}

function getShapeFromSpec(spec) {
  if (!spec) return null

  let dimensions = null
  let orientation = null
  let heightCm = null
  let widthCm = null

  if (
    Number.isFinite(spec.heightCm) &&
    Number.isFinite(spec.widthCm) &&
    spec.heightCm > 0 &&
    spec.widthCm > 0
  ) {
    heightCm = Number(spec.heightCm)
    widthCm = Number(spec.widthCm)
    dimensions = [heightCm, widthCm]
    if (heightCm !== widthCm) orientation = 'portrait'
  } else if (
    Array.isArray(spec.dimensionsCm) &&
    spec.dimensionsCm.length >= 2
  ) {
    const first = Number(spec.dimensionsCm[0])
    const second = Number(spec.dimensionsCm[1])
    if (first > 0 && second > 0) dimensions = [first, second]
  }

  if (!dimensions) return null

  const dimensionLabel =
    heightCm !== null
      ? `${heightCm} cm (H) × ${widthCm} cm (W)`
      : `${dimensions[0]} cm × ${dimensions[1]} cm`

  return {
    dimensionsCm: dimensions,
    value: dimensionLabel,
    ratio: Math.max(...dimensions) / Math.min(...dimensions),
    orientation,
    heightCm,
    widthCm,
  }
}

function parseDpiRule(dpi) {
  if (typeof dpi === 'number' && Number.isFinite(dpi) && dpi > 0) {
    return { kind: 'exact', value: dpi }
  }
  const text = String(dpi ?? '').trim().toLowerCase()
  const lessThan = text.match(/^less\s+than\s+(\d+(?:\.\d+)?)/)
  if (lessThan) return { kind: 'maxExclusive', value: Number(lessThan[1]) }
  const exact = text.match(/^(\d+(?:\.\d+)?)/)
  if (exact) return { kind: 'exact', value: Number(exact[1]) }
  return null
}

function normaliseColour(hasColour) {
  if (hasColour === true) return true
  if (hasColour === false) return false
  return null
}

/**
 * Check the chosen photo against the verified specs for one document method.
 * Results contain statuses, numbers and rule text only, so they can stay in
 * memory safely and be translated by the UI.
 */
export function evaluatePhoto({
  docSpec,
  methodId = '',
  mimeType = '',
  fileName = '',
  detectedFormat = '',
  sizeBytes = 0,
  width = 0,
  height = 0,
  dpi = null,
  hasColour = null,
} = {}) {
  if (!docSpec) return null

  const safeSize = Number.isFinite(Number(sizeBytes))
    ? Math.max(0, Number(sizeBytes))
    : 0
  const safeWidth = Number.isFinite(Number(width))
    ? Math.max(0, Number(width))
    : 0
  const safeHeight = Number.isFinite(Number(height))
    ? Math.max(0, Number(height))
    : 0

  const formatLabel = detectedFormat || detectPhotoFormat(mimeType, fileName)
  const actualKb = safeSize / 1024
  const dpiNumber = Number(dpi)
  const actualDpi =
    dpi !== null &&
    dpi !== undefined &&
    Number.isFinite(dpiNumber) &&
    dpiNumber > 0
      ? Math.round(dpiNumber)
      : null
  const detectedColour = normaliseColour(hasColour)

  const method = getMethod(docSpec, methodId)
  const methodKey = method?.id ?? ''
  const specs = getMethodSpecs(docSpec, methodKey)
  const checks = []
  let colourChecked = false
  let shapeChecked = false

  for (const spec of specs) {
    const sourceFields = {
      source: spec.source ?? null,
      checkedOn: spec.checkedOn ?? null,
    }

    if (spec.fileFormat) {
      const expected = String(spec.fileFormat).toUpperCase()
      const actualUpper = formatLabel.toUpperCase()
      const matches =
        actualUpper === expected ||
        (expected === 'JPG' && actualUpper === 'JPEG') ||
        (expected === 'JPEG' && actualUpper === 'JPG')
      checks.push({
        id: 'format',
        status: matches ? 'match' : 'mismatch',
        actual: formatLabel,
        expected: spec.fileFormat,
        ...sourceFields,
      })
    }

    if (Number.isFinite(Number(spec.maxFileSizeKb)) && Number(spec.maxFileSizeKb) > 0) {
      const limitKb = Number(spec.maxFileSizeKb)
      checks.push({
        id: 'fileSize',
        status: safeSize <= limitKb * 1024 ? 'match' : 'mismatch',
        actualBytes: safeSize,
        actualKb,
        limitKb,
        ...sourceFields,
      })
    }

    if (spec.dpi !== undefined && spec.dpi !== null) {
      const rule = parseDpiRule(spec.dpi)
      if (rule) {
        let status = 'unknown'
        if (actualDpi !== null) {
          status =
            rule.kind === 'maxExclusive'
              ? actualDpi < rule.value
                ? 'match'
                : 'mismatch'
              : Math.abs(actualDpi - rule.value) <= DPI_EXACT_TOLERANCE
                ? 'match'
                : 'mismatch'
        }
        checks.push({
          id: 'dpi',
          status,
          actualDpi,
          ruleKind: rule.kind,
          ruleValue: rule.value,
          ...sourceFields,
        })
      }
    }

    if (spec.colour === true && !colourChecked) {
      colourChecked = true
      checks.push({
        id: 'colour',
        status:
          detectedColour === true
            ? 'match'
            : detectedColour === false
              ? 'mismatch'
              : 'unknown',
        detectedColour,
        ...sourceFields,
      })
    }

    if (!shapeChecked) {
      const shape = getShapeFromSpec(spec)
      if (shape) {
        shapeChecked = true

        if (safeWidth > 0 && safeHeight > 0) {
          const actualRatio =
            Math.max(safeWidth, safeHeight) / Math.min(safeWidth, safeHeight)
          const difference =
            Math.abs(actualRatio - shape.ratio) / shape.ratio
          let status = 'mismatch'
          if (difference <= SHAPE_MATCH_TOLERANCE) status = 'match'
          else if (difference <= SHAPE_WATCH_TOLERANCE) status = 'watch'

          let orientationIssue = false
          if (shape.orientation === 'portrait' && safeWidth > safeHeight) {
            orientationIssue = true
            if (status === 'match') status = 'watch'
          }

          checks.push({
            id: 'shape',
            status,
            width: safeWidth,
            height: safeHeight,
            actualRatio,
            officialRatio: shape.ratio,
            officialSize: shape.value,
            heightCm: shape.heightCm,
            widthCm: shape.widthCm,
            orientationExpected: shape.orientation,
            orientationIssue,
            differencePercent: difference * 100,
            ...sourceFields,
          })
        } else {
          checks.push({
            id: 'shape',
            status: 'unknown',
            width: safeWidth,
            height: safeHeight,
            actualRatio: null,
            officialRatio: shape.ratio,
            officialSize: shape.value,
            heightCm: shape.heightCm,
            widthCm: shape.widthCm,
            orientationExpected: shape.orientation,
            orientationIssue: false,
            differencePercent: null,
            ...sourceFields,
          })
        }
      }
    }
  }

  checks.sort(
    (first, second) =>
      CHECK_ORDER.indexOf(first.id) - CHECK_ORDER.indexOf(second.id),
  )

  const unverified = getMethodUnverified(docSpec, methodKey).map((item) => ({
    id: item.id,
    label: item.label,
    note: item.note ?? '',
    verified: false,
    status: 'Not verified',
    affectsOverall: item.affectsOverall === true,
    source: null,
    checkedOn: item.checkedOn ?? null,
  }))

  const statuses = checks.map((check) => check.status)
  let overall = 'pass'
  if (checks.length === 0) overall = 'review'
  else if (statuses.includes('mismatch')) overall = 'issue'
  else if (statuses.includes('watch') || statuses.includes('unknown')) {
    overall = 'review'
  } else if (unverified.some((item) => item.affectsOverall)) {
    overall = 'review'
  }

  return {
    docId: docSpec.id,
    methodId: methodKey,
    checkedOn: docSpec.lastChecked ?? null,
    overall,
    meta: {
      format: formatLabel,
      sizeBytes: safeSize,
      width: safeWidth,
      height: safeHeight,
      dpi: actualDpi,
      hasColour: detectedColour,
    },
    checks,
    unverified,
  }
}
