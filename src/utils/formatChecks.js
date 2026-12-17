/**
 * Format checks for the Details-Match Checker (Feature 1, Step 4).
 *
 * These functions only check whether the text LOOKS like a valid number or
 * code. They never look anything up and never verify a real document.
 * Every UI result must be labelled "Format check only, not verification".
 *
 * Rules used:
 *  - PAN: 10 characters, 5 letters + 4 digits + 1 letter.
 *  - Aadhaar: 12 digits, first digit 2-9, valid Verhoeff checksum.
 *  - PIN code: 6 digits, first digit 1-9.
 *  - IFSC: 11 characters, 4 letters + 0 + 6 letters or digits.
 */

export const FORMAT_FIELDS = ['pan', 'aadhaar', 'pin', 'ifsc']

export const EMPTY_FORMAT_INPUTS = Object.freeze({
  pan: '',
  aadhaar: '',
  pin: '',
  ifsc: '',
})

// --- Verhoeff checksum (standard lookup tables) ----------------------------

const VERHOEFF_D = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
]

const VERHOEFF_P = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
]

const VERHOEFF_INV = [0, 4, 3, 2, 1, 5, 6, 7, 8, 9]

function verhoeffChecksum(digits) {
  let checksum = 0
  const reversed = digits.split('').reverse()

  for (let index = 0; index < reversed.length; index += 1) {
    const digit = Number(reversed[index])
    checksum = VERHOEFF_D[checksum][VERHOEFF_P[index % 8][digit]]
  }

  return checksum
}

/** True when `digits` (all 0-9) passes the Verhoeff checksum. */
export function verhoeffValidate(digits) {
  if (typeof digits !== 'string' || !/^\d+$/.test(digits)) return false
  return verhoeffChecksum(digits) === 0
}

/**
 * The Verhoeff check digit to append to a digit string, or null for bad input.
 * Used by tests to build made-up numbers and by nobody else.
 */
export function verhoeffCheckDigit(digits) {
  if (typeof digits !== 'string' || !/^\d+$/.test(digits)) return null
  const checksum = verhoeffChecksum(`${digits}0`)
  return String(VERHOEFF_INV[checksum])
}

// --- Result helpers --------------------------------------------------------

function emptyResult(field) {
  return { field, status: 'empty', cleaned: '', reason: '' }
}

function validResult(field, cleaned) {
  return { field, status: 'valid', cleaned, reason: '' }
}

function invalidResult(field, cleaned, reason) {
  return { field, status: 'invalid', cleaned, reason }
}

// --- Individual checks -----------------------------------------------------

export function checkPanFormat(value) {
  const cleaned =
    typeof value === 'string' ? value.replace(/\s+/g, '').toUpperCase() : ''

  if (!cleaned) return emptyResult('pan')

  if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(cleaned)) {
    return invalidResult(
      'pan',
      cleaned,
      'PAN must be 10 characters: 5 letters, 4 digits, then 1 letter (for example ABCDE1234F).',
    )
  }

  return validResult('pan', cleaned)
}

export function checkAadhaarFormat(value) {
  const cleaned =
    typeof value === 'string' ? value.replace(/[\s-]+/g, '') : ''

  if (!cleaned) return emptyResult('aadhaar')

  if (!/^\d{12}$/.test(cleaned)) {
    return invalidResult(
      'aadhaar',
      cleaned,
      'Aadhaar must be exactly 12 digits.',
    )
  }

  if (!/^[2-9]/.test(cleaned)) {
    return invalidResult(
      'aadhaar',
      cleaned,
      'Aadhaar cannot start with 0 or 1. The first digit must be 2 to 9.',
    )
  }

  if (!verhoeffValidate(cleaned)) {
    return invalidResult(
      'aadhaar',
      cleaned,
      'Aadhaar checksum does not match. Check the 12 digits for a typing mistake.',
    )
  }

  return validResult('aadhaar', cleaned)
}

export function checkPinFormat(value) {
  const cleaned = typeof value === 'string' ? value.trim() : ''

  if (!cleaned) return emptyResult('pin')

  if (!/^\d{6}$/.test(cleaned)) {
    return invalidResult('pin', cleaned, 'PIN code must be exactly 6 digits.')
  }

  if (cleaned[0] === '0') {
    return invalidResult(
      'pin',
      cleaned,
      'PIN code cannot start with 0. The first digit must be 1 to 9.',
    )
  }

  return validResult('pin', cleaned)
}

export function checkIfscFormat(value) {
  const cleaned =
    typeof value === 'string' ? value.replace(/\s+/g, '').toUpperCase() : ''

  if (!cleaned) return emptyResult('ifsc')

  if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(cleaned)) {
    return invalidResult(
      'ifsc',
      cleaned,
      'IFSC must be 11 characters: 4 letters, then 0, then 6 letters or digits (for example ABCD0123456).',
    )
  }

  return validResult('ifsc', cleaned)
}

const CHECK_BY_FIELD = {
  pan: checkPanFormat,
  aadhaar: checkAadhaarFormat,
  pin: checkPinFormat,
  ifsc: checkIfscFormat,
}

/** Run the right format check for one field. Unknown fields return empty. */
export function checkFormat(field, value) {
  const checker = CHECK_BY_FIELD[field]
  if (!checker) return emptyResult(String(field ?? ''))
  return checker(value)
}

/** Check every supported field from a `{ pan, aadhaar, pin, ifsc }` object. */
export function checkFormats(inputs = {}) {
  const results = {}

  for (const field of FORMAT_FIELDS) {
    results[field] = checkFormat(field, inputs?.[field] ?? '')
  }

  return results
}

export default checkFormats
