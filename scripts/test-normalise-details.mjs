// Tests for the Details-Match Checker normalisation helpers (Step 2).
// Run with: npm run test:normalise-details
// Uses only made-up sample data.
import assert from 'node:assert/strict'
import {
  ADDRESS_ABBREVIATIONS,
  normaliseAddress,
  normaliseAddressTokens,
  normaliseDate,
  normaliseDetailsDocs,
  normaliseDocumentDetails,
  normaliseName,
  tokenise,
} from '../src/utils/normaliseDetails.js'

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

// --- Names -----------------------------------------------------------------

run('Name: lower case and extra spaces are normalised', () => {
  assert.equal(normaliseName('  RAJESH   kumar  sharma '), 'rajesh kumar sharma')
})

run('Name: punctuation is removed and dots between initials become spaces', () => {
  assert.equal(normaliseName('R.K. Sharma'), 'r k sharma')
  assert.equal(normaliseName('Kumar-Sharma'), 'kumar sharma')
  assert.equal(normaliseName('Anjali (Anu)'), 'anjali anu')
  assert.equal(normaliseName('Sharma, Rajesh'), 'sharma rajesh')
})

run('Name: apostrophes are dropped, not turned into a space', () => {
  assert.equal(normaliseName("D'Souza"), 'dsouza')
  assert.equal(normaliseName('D\u2019Souza'), 'dsouza')
})

run('Name: accents are folded', () => {
  assert.equal(normaliseName('José'), 'jose')
})

run('Name: Devanagari text is kept as letters', () => {
  assert.equal(normaliseName('राजेश  कुमार'), 'राजेश कुमार')
})

run('Tokens: bad input returns an empty list', () => {
  assert.deepEqual(tokenise(null), [])
  assert.deepEqual(tokenise(undefined), [])
  assert.deepEqual(tokenise('   '), [])
  assert.deepEqual(tokenise(123), [])
})

// --- Addresses -------------------------------------------------------------

run('Address: case, punctuation and spaces are normalised', () => {
  assert.equal(
    normaliseAddress('12,  MG   Road, Pune - 411005'),
    '12 mg road pune 411005',
  )
  assert.equal(normaliseAddress('Pune-411001'), 'pune 411001')
})

run('Address: Rd/Road and Nr/Near short forms are expanded', () => {
  assert.equal(
    normaliseAddress('12, MG Rd., Nr. Shivaji Nagar, Pune 411005'),
    '12 mg road near shivaji nagar pune 411005',
  )
  assert.equal(
    normaliseAddress('12 MG ROAD NEAR SHIVAJI NAGAR'),
    '12 mg road near shivaji nagar',
  )
})

run('Address: other listed short forms are expanded token by token', () => {
  assert.equal(normaliseAddress('Opp. Bus Stand, Bldg 2, Apt 4'), 'opposite bus stand building 2 apartment 4')
  assert.equal(normaliseAddress('2nd Flr, Dist Pune'), '2nd floor district pune')
  assert.equal(ADDRESS_ABBREVIATIONS.rd, 'road')
  assert.equal(ADDRESS_ABBREVIATIONS.nr, 'near')
})

run('Address: short forms inside longer words are NOT expanded', () => {
  assert.deepEqual(normaliseAddressTokens('Board word Rd'), ['board', 'word', 'road'])
  assert.equal(normaliseAddress('Standard'), 'standard')
})

run('Address: bad input never throws', () => {
  assert.equal(normaliseAddress(null), '')
  assert.deepEqual(normaliseAddressTokens(undefined), [])
})

// --- Dates -----------------------------------------------------------------

run('Date: ISO year-first formats are valid and unambiguous', () => {
  assert.deepEqual(normaliseDate('1990-03-12'), {
    status: 'valid',
    iso: '1990-03-12',
    candidates: ['1990-03-12'],
  })
  assert.equal(normaliseDate('1990/03/12').iso, '1990-03-12')
  assert.equal(normaliseDate('1990.3.12').iso, '1990-03-12')
})

run('Date: 12/03/1990 style is flagged ambiguous, never guessed', () => {
  assert.deepEqual(normaliseDate('12/03/1990'), {
    status: 'ambiguous',
    iso: null,
    candidates: ['1990-03-12', '1990-12-03'],
  })
  assert.equal(normaliseDate('12-03-1990').status, 'ambiguous')
  assert.equal(normaliseDate('12.03.1990').status, 'ambiguous')
  assert.equal(normaliseDate('1/2/1990').status, 'ambiguous')
})

run('Date: identical day and month is not ambiguous', () => {
  assert.deepEqual(normaliseDate('03/03/1990'), {
    status: 'valid',
    iso: '1990-03-03',
    candidates: ['1990-03-03'],
  })
})

run('Date: unambiguous numeric dates are normalised', () => {
  assert.equal(normaliseDate('25/03/1990').iso, '1990-03-25')
  assert.equal(normaliseDate('03/25/1990').iso, '1990-03-25')
  assert.equal(normaliseDate('29/02/1992').iso, '1992-02-29')
})

run('Date: month-name formats are normalised', () => {
  assert.equal(normaliseDate('12 Mar 1990').iso, '1990-03-12')
  assert.equal(normaliseDate('12 March 1990').iso, '1990-03-12')
  assert.equal(normaliseDate('12-Mar-1990').iso, '1990-03-12')
  assert.equal(normaliseDate('12 Sept, 1990').iso, '1990-09-12')
  assert.equal(normaliseDate('Mar 12, 1990').iso, '1990-03-12')
  assert.equal(normaliseDate('march 12 1990').iso, '1990-03-12')
  assert.equal(normaliseDate('5 mar 1990').iso, '1990-03-05')
})

run('Date: impossible dates are invalid', () => {
  assert.equal(normaliseDate('31/02/1990').status, 'invalid')
  assert.equal(normaliseDate('29/02/1991').status, 'invalid')
  assert.equal(normaliseDate('1990-13-01').status, 'invalid')
  assert.equal(normaliseDate('12 Foo 1990').status, 'invalid')
  assert.equal(normaliseDate('12/13/1990').iso, '1990-12-13')
})

run('Date: empty and unrecognised values are reported, not guessed', () => {
  assert.deepEqual(normaliseDate(''), { status: 'empty', iso: null, candidates: [] })
  assert.deepEqual(normaliseDate('   '), { status: 'empty', iso: null, candidates: [] })
  assert.deepEqual(normaliseDate(null), { status: 'empty', iso: null, candidates: [] })
  assert.deepEqual(normaliseDate('not a date'), { status: 'invalid', iso: null, candidates: [] })
  assert.deepEqual(normaliseDate('12/03/90'), { status: 'invalid', iso: null, candidates: [] })
})

// --- Full document entries -------------------------------------------------

run('One document entry produces a separate normalised copy', () => {
  const original = {
    key: 'k1',
    docType: 'pan',
    name: 'R.K. Sharma',
    dob: '12/03/1990',
    address: '12, MG Rd., Nr. Shivaji Nagar, Pune 411005',
  }
  const normalised = normaliseDocumentDetails(original)

  assert.deepEqual(normalised, {
    docType: 'pan',
    name: { normalised: 'r k sharma', tokens: ['r', 'k', 'sharma'] },
    dob: {
      status: 'ambiguous',
      iso: null,
      candidates: ['1990-03-12', '1990-12-03'],
    },
    address: {
      normalised: '12 mg road near shivaji nagar pune 411005',
      tokens: ['12', 'mg', 'road', 'near', 'shivaji', 'nagar', 'pune', '411005'],
    },
  })

  // The original entry is not modified.
  assert.equal(original.name, 'R.K. Sharma')
  assert.equal(original.address, '12, MG Rd., Nr. Shivaji Nagar, Pune 411005')
})

run('Equivalent spellings normalise to the same strings', () => {
  const a = {
    docType: 'pan',
    name: 'RAJESH KUMAR SHARMA',
    dob: '12/03/1990',
    address: '12, MG Rd., Nr. Shivaji Nagar, Pune - 411005',
  }
  const b = {
    docType: 'voter-id',
    name: 'rajesh  kumar sharma',
    dob: '12 March 1990',
    address: '12 MG ROAD NEAR SHIVAJI NAGAR PUNE 411005',
  }
  const [left, right] = normaliseDetailsDocs([a, b])

  assert.equal(left.name.normalised, right.name.normalised)
  assert.equal(left.address.normalised, right.address.normalised)
  assert.equal(left.dob.candidates.includes('1990-03-12'), true)
  assert.equal(right.dob.iso, '1990-03-12')
})

run('normaliseDetailsDocs handles bad input', () => {
  assert.deepEqual(normaliseDetailsDocs(null), [])
  assert.deepEqual(normaliseDetailsDocs([null]), [
    {
      docType: '',
      name: { normalised: '', tokens: [] },
      dob: { status: 'empty', iso: null, candidates: [] },
      address: { normalised: '', tokens: [] },
    },
  ])
})

if (failures) {
  console.error(`\n${failures} normalisation test(s) failed`)
  process.exit(1)
}

console.log('\nAll normalisation tests passed.')
