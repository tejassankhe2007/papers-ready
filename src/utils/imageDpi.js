// Read print-resolution (DPI) metadata from JPEG and PNG files.
// This only inspects file bytes on the device. Nothing is uploaded or stored.

function toBytes(input) {
  if (input instanceof Uint8Array) return input
  if (input instanceof ArrayBuffer) return new Uint8Array(input)
  if (ArrayBuffer.isView(input)) {
    return new Uint8Array(input.buffer, input.byteOffset, input.byteLength)
  }
  return null
}

function normalizeDpi(value) {
  if (!Number.isFinite(value) || value < 10 || value > 100000) return null
  return Math.round(value)
}

function readUint16(bytes, offset, littleEndian) {
  if (offset < 0 || offset + 2 > bytes.length) return null
  return littleEndian
    ? bytes[offset] | (bytes[offset + 1] << 8)
    : (bytes[offset] << 8) | bytes[offset + 1]
}

function readUint32(bytes, offset, littleEndian) {
  if (offset < 0 || offset + 4 > bytes.length) return null
  if (littleEndian) {
    return (
      (bytes[offset] |
        (bytes[offset + 1] << 8) |
        (bytes[offset + 2] << 16) |
        (bytes[offset + 3] << 24)) >>>
      0
    )
  }
  return (
    ((bytes[offset] << 24) |
      (bytes[offset + 1] << 16) |
      (bytes[offset + 2] << 8) |
      bytes[offset + 3]) >>>
    0
  )
}

function readAscii(bytes, offset, length) {
  if (offset < 0 || offset + length > bytes.length) return ''
  let text = ''
  for (let index = 0; index < length; index += 1) {
    text += String.fromCharCode(bytes[offset + index])
  }
  return text
}

function parseJfif(bytes, start, length) {
  // 'JFIF\0' (5) + version (2) + units (1) + Xdensity (2) + Ydensity (2)
  if (length < 12 || readAscii(bytes, start, 5) !== 'JFIF\0') return null
  const units = bytes[start + 7]
  const xDensity = readUint16(bytes, start + 8, false)
  const yDensity = readUint16(bytes, start + 10, false)
  const density = xDensity || yDensity
  if (!density) return null
  if (units === 1) return normalizeDpi(density)
  if (units === 2) return normalizeDpi(density * 2.54)
  // units === 0 only records an aspect ratio, not a real DPI.
  return null
}

function parseExifApp1(bytes, start, length) {
  if (length < 14 || readAscii(bytes, start, 6) !== 'Exif\0\0') return null
  const tiff = start + 6

  const byteOrder = readAscii(bytes, tiff, 2)
  let littleEndian
  if (byteOrder === 'II') littleEndian = true
  else if (byteOrder === 'MM') littleEndian = false
  else return null

  if (readUint16(bytes, tiff + 2, littleEndian) !== 42) return null
  const ifdOffset = readUint32(bytes, tiff + 4, littleEndian)
  if (ifdOffset === null) return null

  const ifd = tiff + ifdOffset
  if (ifd + 2 > bytes.length) return null
  const entryCount = readUint16(bytes, ifd, littleEndian)
  if (!entryCount || entryCount > 512) return null

  let xResolution = null
  let yResolution = null
  let unit = 2 // EXIF default is inches when the unit tag is missing.

  for (let index = 0; index < entryCount; index += 1) {
    const entry = ifd + 2 + index * 12
    if (entry + 12 > bytes.length) break

    const tag = readUint16(bytes, entry, littleEndian)
    if (tag === 0x011a || tag === 0x011b) {
      const type = readUint16(bytes, entry + 2, littleEndian)
      const count = readUint32(bytes, entry + 4, littleEndian)
      if (type !== 5 || !count) continue
      const pointer = readUint32(bytes, entry + 8, littleEndian)
      if (pointer === null) continue
      const at = tiff + pointer
      const numerator = readUint32(bytes, at, littleEndian)
      const denominator = readUint32(bytes, at + 4, littleEndian)
      if (!numerator || !denominator) continue
      const value = numerator / denominator
      if (tag === 0x011a) xResolution = value
      else yResolution = value
    } else if (tag === 0x0128) {
      const type = readUint16(bytes, entry + 2, littleEndian)
      if (type === 3) {
        const nextUnit = readUint16(bytes, entry + 8, littleEndian)
        if (nextUnit === 1 || nextUnit === 2 || nextUnit === 3) {
          unit = nextUnit
        }
      }
    }
  }

  const resolution = xResolution ?? yResolution
  if (!resolution || unit === 1) return null
  return normalizeDpi(unit === 3 ? resolution * 2.54 : resolution)
}

function parseJpeg(bytes) {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return null
  let position = 2

  while (position + 3 < bytes.length) {
    if (bytes[position] !== 0xff) {
      position += 1
      continue
    }

    let markerAt = position
    while (markerAt < bytes.length && bytes[markerAt] === 0xff) markerAt += 1
    if (markerAt >= bytes.length) break

    const marker = bytes[markerAt]
    position = markerAt + 1
    if (marker === 0xd9 || marker === 0xda) break // End of image or start of scan.
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue

    if (position + 1 >= bytes.length) break
    const segmentLength = (bytes[position] << 8) | bytes[position + 1]
    if (segmentLength < 2 || position + segmentLength > bytes.length) break

    const payloadStart = position + 2
    const payloadLength = segmentLength - 2

    if (marker === 0xe0) {
      const dpi = parseJfif(bytes, payloadStart, payloadLength)
      if (dpi) return dpi
    } else if (marker === 0xe1) {
      const dpi = parseExifApp1(bytes, payloadStart, payloadLength)
      if (dpi) return dpi
    }

    position += segmentLength
  }

  return null
}

function parsePng(bytes) {
  if (bytes.length < 33) return null
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]
  for (let index = 0; index < signature.length; index += 1) {
    if (bytes[index] !== signature[index]) return null
  }

  let position = 8
  while (position + 12 <= bytes.length) {
    const chunkLength = readUint32(bytes, position, false)
    if (chunkLength === null) break
    const type = readAscii(bytes, position + 4, 4)
    const dataStart = position + 8

    if (type === 'pHYs' && chunkLength >= 9) {
      if (dataStart + 9 > bytes.length) return null
      const pixelsPerUnitX = readUint32(bytes, dataStart, false)
      const pixelsPerUnitY = readUint32(bytes, dataStart + 4, false)
      const unit = bytes[dataStart + 8]
      const pixelsPerMetre = pixelsPerUnitX || pixelsPerUnitY
      if (unit === 1 && pixelsPerMetre > 0) {
        return normalizeDpi(pixelsPerMetre * 0.0254)
      }
      return null
    }

    if (type === 'IDAT' || type === 'IEND') break
    if (dataStart + chunkLength + 4 > bytes.length) break
    position = dataStart + chunkLength + 4
  }

  return null
}

/**
 * Return the file's DPI as a rounded integer, or null when the file does not
 * store a print resolution. Works for JPEG (JFIF/EXIF) and PNG (pHYs).
 */
export function readImageDpi(input) {
  const bytes = toBytes(input)
  if (!bytes || bytes.length < 4) return null

  try {
    if (bytes[0] === 0xff && bytes[1] === 0xd8) return parseJpeg(bytes)
    if (bytes[0] === 0x89 && bytes[1] === 0x50) return parsePng(bytes)
  } catch {
    return null
  }
  return null
}
