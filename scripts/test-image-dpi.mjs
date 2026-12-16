// Tests for reading DPI from JPEG and PNG files (Feature 2, Step 8).
// Run with: npm run test:image-dpi
// Uses tiny hand-built file headers only. No real photos or personal data.
import assert from 'node:assert/strict'
import { readImageDpi } from '../src/utils/imageDpi.js'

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

function u16le(value) {
  return [value & 0xff, (value >> 8) & 0xff]
}

function u32be(value) {
  return [
    (value >>> 24) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 8) & 0xff,
    value & 0xff,
  ]
}

function u32le(value) {
  return [
    value & 0xff,
    (value >>> 8) & 0xff,
    (value >>> 16) & 0xff,
    (value >>> 24) & 0xff,
  ]
}

function ascii(text) {
  return [...text].map((character) => character.charCodeAt(0))
}

function bytes(...parts) {
  return Uint8Array.from(parts.flat(Infinity))
}

// --- JPEG fixtures ---------------------------------------------------------

function jfifSegment({ units = 1, x = 200, y = 200 } = {}) {
  const payload = [
    ...ascii('JFIF\0'),
    1,
    1,
    units,
    ...u16be(x),
    ...u16be(y),
    0,
    0,
  ]
  return [0xff, 0xe0, ...u16be(payload.length + 2), ...payload]
}

function jpegWithJfif(options) {
  return bytes([0xff, 0xd8], jfifSegment(options), [0xff, 0xd9])
}

function jpegWithExif({
  byteOrder = 'II',
  x = [300, 1],
  y = [300, 1],
  resolutionUnit = 2,
  includeX = true,
  includeY = true,
  includeUnit = true,
  badVersion = false,
} = {}) {
  const littleEndian = byteOrder === 'II'
  const u16 = littleEndian ? u16le : u16be
  const u32 = littleEndian ? u32le : u32be

  const entries = []
  if (includeX) entries.push({ tag: 0x011a, value: x })
  if (includeY) entries.push({ tag: 0x011b, value: y })
  if (includeUnit) entries.push({ tag: 0x0128, unit: resolutionUnit })

  const ifdOffset = 8
  const dataStart = ifdOffset + 2 + entries.length * 12 + 4
  let dataOffset = dataStart
  const entryBytes = []
  const dataBytes = []

  for (const entry of entries) {
    if (entry.tag === 0x0128) {
      entryBytes.push([
        ...u16(entry.tag),
        ...u16(3),
        ...u32(1),
        ...u16(entry.unit),
        0,
        0,
      ])
    } else {
      entryBytes.push([
        ...u16(entry.tag),
        ...u16(5),
        ...u32(1),
        ...u32(dataOffset),
      ])
      dataBytes.push([...u32(entry.value[0]), ...u32(entry.value[1])])
      dataOffset += 8
    }
  }

  const tiff = [
    ...ascii(byteOrder),
    ...u16(badVersion ? 43 : 42),
    ...u32(ifdOffset),
    ...u16(entries.length),
    ...entryBytes.flat(),
    ...u32(0),
    ...dataBytes.flat(),
  ]
  const payload = [...ascii('Exif\0\0'), ...tiff]
  const segment = [0xff, 0xe1, ...u16be(payload.length + 2), ...payload]
  return bytes([0xff, 0xd8], segment, [0xff, 0xd9])
}

// --- PNG fixtures ----------------------------------------------------------

function pngChunk(type, data) {
  return [...u32be(data.length), ...ascii(type), ...data, 0, 0, 0, 0]
}

function pngWithPhys({
  x = 7874,
  y = 7874,
  unit = 1,
  includePhys = true,
  afterIdat = false,
} = {}) {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
  const ihdr = pngChunk('IHDR', [0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0])
  const phys = pngChunk('pHYs', [...u32be(x), ...u32be(y), unit])
  const idat = pngChunk('IDAT', [0])
  const iend = pngChunk('IEND', [])

  let chunks
  if (!includePhys) chunks = [ihdr, idat, iend]
  else if (afterIdat) chunks = [ihdr, idat, phys, iend]
  else chunks = [ihdr, phys, idat, iend]

  return bytes(signature, ...chunks)
}

// --- JPEG: JFIF ------------------------------------------------------------

run('JFIF: inches (unit 1) are read as DPI', () => {
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 200, y: 200 })), 200)
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 96, y: 96 })), 96)
})

run('JFIF: uses X density when Y is empty', () => {
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 0, y: 150 })), 150)
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 150, y: 0 })), 150)
})

run('JFIF: dots per cm (unit 2) are converted to DPI', () => {
  assert.equal(readImageDpi(jpegWithJfif({ units: 2, x: 100, y: 100 })), 254)
  assert.equal(readImageDpi(jpegWithJfif({ units: 2, x: 39, y: 39 })), 99)
})

run('JFIF: aspect-ratio-only, zero and tiny densities are not DPI', () => {
  assert.equal(readImageDpi(jpegWithJfif({ units: 0, x: 1, y: 1 })), null)
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 0, y: 0 })), null)
  assert.equal(readImageDpi(jpegWithJfif({ units: 1, x: 5, y: 5 })), null)
})

// --- JPEG: EXIF ------------------------------------------------------------

run('EXIF: little-endian inches and big-endian inches are read', () => {
  const little = jpegWithExif({ byteOrder: 'II', x: [300, 1], y: [300, 1] })
  const big = jpegWithExif({ byteOrder: 'MM', x: [240, 1], y: [240, 1] })
  assert.equal(readImageDpi(little), 300)
  assert.equal(readImageDpi(big), 240)
})

run('EXIF: centimetres (unit 3) are converted to DPI', () => {
  const fixture = jpegWithExif({
    byteOrder: 'MM',
    x: [100, 1],
    y: [100, 1],
    resolutionUnit: 3,
  })
  assert.equal(readImageDpi(fixture), 254)
})

run('EXIF: missing unit tag defaults to inches, unit 1 is ignored', () => {
  const defaultInches = jpegWithExif({
    includeUnit: false,
    x: [180, 1],
    y: [180, 1],
  })
  const noUnit = jpegWithExif({ resolutionUnit: 1, x: [300, 1], y: [300, 1] })
  assert.equal(readImageDpi(defaultInches), 180)
  assert.equal(readImageDpi(noUnit), null)
})

run('EXIF: falls back to Y resolution and supports fractional values', () => {
  const onlyY = jpegWithExif({
    includeX: false,
    y: [150, 1],
    includeUnit: false,
  })
  const fractional = jpegWithExif({ x: [399, 2], y: [399, 2] })
  assert.equal(readImageDpi(onlyY), 150)
  assert.equal(readImageDpi(fractional), 200)
})

run('EXIF: broken headers, zero fractions and empty IFDs return null', () => {
  assert.equal(readImageDpi(jpegWithExif({ badVersion: true })), null)
  assert.equal(readImageDpi(jpegWithExif({ x: [300, 0], includeY: false })), null)
  assert.equal(
    readImageDpi(
      jpegWithExif({ includeX: false, includeY: false, includeUnit: false }),
    ),
    null,
  )
})

// --- PNG: pHYs -------------------------------------------------------------

run('PNG: pHYs pixels per metre (unit 1) are converted to DPI', () => {
  assert.equal(readImageDpi(pngWithPhys({ x: 7874, y: 7874 })), 200)
  assert.equal(readImageDpi(pngWithPhys({ x: 5906, y: 5906 })), 150)
  assert.equal(readImageDpi(pngWithPhys({ x: 2835, y: 2835 })), 72)
})

run('PNG: uses X density when Y is empty', () => {
  assert.equal(readImageDpi(pngWithPhys({ x: 0, y: 7874 })), 200)
})

run('PNG: unknown unit, tiny density and missing pHYs return null', () => {
  assert.equal(readImageDpi(pngWithPhys({ x: 7874, y: 7874, unit: 0 })), null)
  assert.equal(readImageDpi(pngWithPhys({ x: 1, y: 1, unit: 1 })), null)
  assert.equal(readImageDpi(pngWithPhys({ includePhys: false })), null)
})

run('PNG: pHYs placed after IDAT is not read', () => {
  assert.equal(readImageDpi(pngWithPhys({ afterIdat: true })), null)
})

// --- Input handling --------------------------------------------------------

run('Input: accepts Uint8Array, ArrayBuffer, DataView and offset views', () => {
  const original = jpegWithJfif({ units: 1, x: 200, y: 200 })

  assert.equal(readImageDpi(original), 200)
  assert.equal(readImageDpi(original.buffer), 200)
  assert.equal(
    readImageDpi(new DataView(original.buffer, 0, original.byteLength)),
    200,
  )

  const padded = new Uint8Array(4 + original.byteLength + 2)
  padded.set([9, 8, 7, 6], 0)
  padded.set(original, 4)
  padded.set([5, 4], 4 + original.byteLength)
  const offsetView = padded.subarray(4, 4 + original.byteLength)
  assert.equal(offsetView.byteOffset, 4)
  assert.equal(readImageDpi(offsetView), 200)
})

run('Input: invalid, empty, truncated and non-image bytes return null', () => {
  assert.equal(readImageDpi(null), null)
  assert.equal(readImageDpi(undefined), null)
  assert.equal(readImageDpi('not bytes'), null)
  assert.equal(readImageDpi({}), null)
  assert.equal(readImageDpi(new Uint8Array()), null)
  assert.equal(readImageDpi(new Uint8Array([0xff, 0xd8])), null)

  const truncatedJpeg = jpegWithJfif({ units: 1, x: 200, y: 200 }).slice(0, 10)
  assert.equal(readImageDpi(truncatedJpeg), null)

  const truncatedPng = pngWithPhys().slice(0, 20)
  assert.equal(readImageDpi(truncatedPng), null)

  const garbage = bytes([0x00, 0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77])
  assert.equal(readImageDpi(garbage), null)

  // A JPEG whose APP0 segment claims more bytes than the file has.
  const badLength = bytes(
    [0xff, 0xd8, 0xff, 0xe0, 0xff, 0xff],
    ascii('JFIF\0'),
    [1, 1, 1, 0, 200, 0, 200, 0, 0],
  )
  assert.equal(readImageDpi(badLength), null)
})

if (failures) {
  console.error(`\n${failures} DPI test(s) failed`)
  process.exit(1)
}

console.log('\nAll image DPI tests passed.')
