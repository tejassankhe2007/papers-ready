// Tests for the Details-Match Checker format checks (Step 4).
// Run with: npm run test:format-checks
// Uses only made-up sample numbers.
import assert from 'node:assert/strict'
import {
  EMPTY_FORMAT_INPUTS,
  FORMAT_FIELDS,
  checkAadhaarFormat,
  checkFormat,
  checkFormats,
  checkIfscFormat,
  checkPanFormat,
  checkPinFormat,
  verhoeffCheckDigit,
  verhoeffValidate,
} from '../src/utils/formatChecks.js'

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

// Made-up Aadhaar-like numbers with a correct Verhoeff check digit.
function makeAadhaar(base11) {
  return `${base11}${verhoeffCheckDigit(base11)}`
}

// --- Verhoeff --------------------------------------------------------------

run('Verhoeff: known example 2363 is valid and 2364 is not', () => {
  assert.equal(verhoeffValidate('2363'), true)
  assert.equal(verhoeffValidate('2364'), false)
  assert.equal(verhoeffCheckDigit('236'), '3')
  assert.equal(verhoeffCheckDigit('abc'), null)
  assert.equal(verhoeffValidate('12a3'), false)
})

run('Verhoeff: every generated check digit validates, changing one digit fails', () => {
  for (const base of ['23456789012', '98765432109', '51234567890']) {
    const full = makeAadhaar(base)
    assert.equal(full.length, 12)
    assert.equal(verhoeffValidate(full), true)

    const wrongLast = `${full.slice(0, 11)}${(Number(full[11]) + 1) % 10}`
    assert.equal(verhoeffValidate(wrongLast), false)

    // Swapping two adjacent digits should also fail.
    const swapped = `${full[1]}${full[0]}${full.slice(2)}`
    assert.equal(verhoeffValidate(swapped), false)
  }
})

// --- PAN -------------------------------------------------------------------

run('PAN: valid format passes, lower case and spaces are cleaned', () => {
  const result = checkPanFormat('ABCDE1234F')
  assert.equal(result.status, 'valid')
  assert.equal(result.cleaned, 'ABCDE1234F')

  assert.equal(checkPanFormat('abcde1234f').status, 'valid')
  assert.equal(checkPanFormat('  ABCDE 1234 F ').status, 'valid')
})

run('PAN: wrong length or wrong character pattern is invalid', () => {
  for (const bad of [
    'ABCDE1234',
    'ABCDE12345',
    'ABCD1234FG',
    'ABCDE12345',
    '12345ABCDE',
    'ABCDE1234!',
    'ABCDE123F',
  ]) {
    const result = checkPanFormat(bad)
    assert.equal(result.status, 'invalid', bad)
    assert.match(result.reason, /10 characters: 5 letters, 4 digits, then 1 letter/)
  }
})

run('PAN: empty input is neither valid nor invalid', () => {
  assert.equal(checkPanFormat('').status, 'empty')
  assert.equal(checkPanFormat('   ').status, 'empty')
  assert.equal(checkPanFormat(null).status, 'empty')
})

// --- Aadhaar ---------------------------------------------------------------

run('Aadhaar: valid 12-digit number with correct checksum passes', () => {
  const number = makeAadhaar('23456789012')
  const result = checkAadhaarFormat(number)
  assert.equal(result.status, 'valid')
  assert.equal(result.cleaned, number)

  // Spaces and hyphens are ignored for reading the number.
  const spaced = `${number.slice(0, 4)} ${number.slice(4, 8)} ${number.slice(8)}`
  assert.equal(checkAadhaarFormat(spaced).status, 'valid')
  assert.equal(checkAadhaarFormat(spaced).cleaned, number)
  assert.equal(
    checkAadhaarFormat(`${number.slice(0, 4)}-${number.slice(4)}`).status,
    'valid',
  )
})

run('Aadhaar: wrong number of digits is invalid', () => {
  for (const bad of ['23456789012', '2345678901234', '2345 6789 012a', '']) {
    const result = checkAadhaarFormat(bad)
    if (bad === '') {
      assert.equal(result.status, 'empty')
    } else {
      assert.equal(result.status, 'invalid', bad)
      assert.match(result.reason, /12 digits|exactly 12 digits/)
    }
  }
})

run('Aadhaar: first digit must be 2 to 9, even if the checksum matches', () => {
  for (const first of ['0', '1']) {
    const number = makeAadhaar(`${first}2345678901`)
    assert.equal(number.length, 12)
    assert.equal(verhoeffValidate(number), true)
    const result = checkAadhaarFormat(number)
    assert.equal(result.status, 'invalid')
    assert.match(result.reason, /cannot start with 0 or 1/)
  }

  for (const first of ['2', '9']) {
    const number = makeAadhaar(`${first}2345678901`)
    assert.equal(number.length, 12)
    assert.equal(checkAadhaarFormat(number).status, 'valid')
  }
})

run('Aadhaar: a wrong checksum digit is invalid with a clear reason', () => {
  const number = makeAadhaar('23456789012')
  const wrong = `${number.slice(0, 11)}${(Number(number[11]) + 1) % 10}`
  const result = checkAadhaarFormat(wrong)
  assert.equal(result.status, 'invalid')
  assert.match(result.reason, /checksum does not match/)
})

// --- PIN code --------------------------------------------------------------

run('PIN code: 6 digits starting 1-9 passes', () => {
  assert.equal(checkPinFormat('411001').status, 'valid')
  assert.equal(checkPinFormat('110001').status, 'valid')
  assert.equal(checkPinFormat(' 411001 ').status, 'valid')
  assert.equal(checkPinFormat(' 411001 ').cleaned, '411001')
})

run('PIN code: wrong length, leading zero or letters are invalid', () => {
  assert.match(checkPinFormat('41100').reason, /exactly 6 digits/)
  assert.match(checkPinFormat('4110012').reason, /exactly 6 digits/)
  assert.match(checkPinFormat('41100a').reason, /exactly 6 digits/)
  assert.match(checkPinFormat('011001').reason, /cannot start with 0/)
  assert.equal(checkPinFormat('').status, 'empty')
})

// --- IFSC ------------------------------------------------------------------

run('IFSC: valid 11-character code passes, lower case is cleaned', () => {
  assert.equal(checkIfscFormat('ABCD0123456').status, 'valid')
  assert.equal(checkIfscFormat('sbin0001234').status, 'valid')
  assert.equal(checkIfscFormat('sbin0001234').cleaned, 'SBIN0001234')
  assert.equal(checkIfscFormat(' SBIN0 001234 ').status, 'valid')
})

run('IFSC: wrong pattern is invalid', () => {
  for (const bad of [
    'ABCD012345',
    'ABCD01234567',
    'ABCD1123456',
    'ABC10123456',
    'ABCD01234@6',
  ]) {
    const result = checkIfscFormat(bad)
    assert.equal(result.status, 'invalid', bad)
    assert.match(result.reason, /IFSC must be 11 characters: 4 letters, then 0/)
  }
  assert.equal(checkIfscFormat('').status, 'empty')
})

// --- Combined helpers ------------------------------------------------------

run('checkFormats runs all four checks and keeps empty fields empty', () => {
  const number = makeAadhaar('23456789012')
  const results = checkFormats({
    pan: 'abcde1234f',
    aadhaar: number,
    pin: '411001',
    ifsc: 'abcd0123456',
  })

  assert.deepEqual(Object.keys(results).sort(), [...FORMAT_FIELDS].sort())
  for (const field of FORMAT_FIELDS) {
    assert.equal(results[field].status, 'valid', field)
  }

  const empty = checkFormats(EMPTY_FORMAT_INPUTS)
  for (const field of FORMAT_FIELDS) {
    assert.equal(empty[field].status, 'empty', field)
  }

  const missing = checkFormats()
  assert.equal(missing.pan.status, 'empty')
  assert.equal(checkFormat('unknown', 'x').status, 'empty')
  assert.equal(checkFormat('pin', '011001').status, 'invalid')
})

if (failures) {
  console.error(`\n${failures} format-check test(s) failed`)
  process.exit(1)
}

console.log('\nAll format-check tests passed.')
