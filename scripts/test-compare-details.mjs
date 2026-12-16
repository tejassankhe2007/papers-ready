// Tests for the Details-Match Checker comparison helpers (Step 3).
// Run with: npm run test:compare-details
// Uses only made-up sample data.
import assert from 'node:assert/strict'
import {
  compareDetails,
  formatIsoDate,
} from '../src/utils/compareDetails.js'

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

function makeDoc(overrides = {}) {
  return {
    docType: 'pan',
    name: 'RAJESH KUMAR SHARMA',
    dob: '12 Mar 1990',
    address: '12, MG Rd., Nr. Shivaji Nagar, Pune 411005',
    ...overrides,
  }
}

function field(result, name) {
  return result.fields.find((entry) => entry.field === name)
}

function reasons(result, name) {
  return field(result, name).reasons.join(' ')
}

run('formatIsoDate prints a readable fixed English date', () => {
  assert.equal(formatIsoDate('1990-03-12'), '12 Mar 1990')
  assert.equal(formatIsoDate('2001-12-05'), '5 Dec 2001')
  assert.equal(formatIsoDate('bad'), 'bad')
})

run('Identical details on both documents match everywhere', () => {
  const result = compareDetails([
    makeDoc({ docType: 'pan' }),
    makeDoc({ docType: 'voter-id' }),
  ])
  assert.equal(result.overall, 'match')
  assert.equal(result.documentCount, 2)
  assert.deepEqual(
    result.fields.map((entry) => [entry.field, entry.status]),
    [
      ['name', 'match'],
      ['dob', 'match'],
      ['address', 'match'],
    ],
  )
  assert.match(reasons(result, 'name'), /Names match/)
  assert.match(reasons(result, 'dob'), /12 Mar 1990/)
  assert.match(reasons(result, 'address'), /Addresses match/)
})

run('Case, spacing, punctuation, short forms and date format differences still match', () => {
  const result = compareDetails([
    makeDoc({ docType: 'pan' }),
    makeDoc({
      docType: 'voter-id',
      name: 'rajesh  kumar sharma',
      dob: '1990-03-12',
      address: '12 MG ROAD NEAR SHIVAJI NAGAR PUNE 411005',
    }),
  ])
  assert.equal(result.overall, 'match')
})

run('Name: reordered words are a match with a word-order reason', () => {
  const result = compareDetails([
    makeDoc(),
    makeDoc({ name: 'Sharma Rajesh Kumar' }),
  ])
  assert.equal(field(result, 'name').status, 'match')
  assert.match(reasons(result, 'name'), /different order/)
})

run('Name: initials are flagged as Watch out', () => {
  const result = compareDetails([
    makeDoc({ name: 'R. K. Sharma' }),
    makeDoc({ name: 'Rajesh Kumar Sharma' }),
  ])
  assert.equal(field(result, 'name').status, 'watch')
  assert.match(reasons(result, 'name'), /Initials are used/)
  assert.equal(result.overall, 'watch')
})

run('Name: a missing or extra name word is flagged as Watch out', () => {
  const result = compareDetails([
    makeDoc({ name: 'Rajesh Sharma' }),
    makeDoc({ name: 'Rajesh Kumar Sharma' }),
  ])
  assert.equal(field(result, 'name').status, 'watch')
  assert.match(reasons(result, 'name'), /extra or missing name word/)
  assert.match(reasons(result, 'name'), /kumar/)
})

run('Name: slight spelling variants are flagged as Watch out', () => {
  const first = compareDetails([
    makeDoc({ name: 'Rajesh Kumar Sharma' }),
    makeDoc({ name: 'Rajes Kumaar Sharma' }),
  ])
  assert.equal(field(first, 'name').status, 'watch')
  assert.match(reasons(first, 'name'), /Spelling differs slightly/)

  const transliteration = compareDetails([
    makeDoc({ name: 'Lakshmi Devi' }),
    makeDoc({ name: 'Laxmi Devi' }),
  ])
  assert.equal(field(transliteration, 'name').status, 'watch')
  assert.match(reasons(transliteration, 'name'), /Spelling differs slightly/)

  const mohammed = compareDetails([
    makeDoc({ name: 'Mohammed Ali' }),
    makeDoc({ name: 'Mohammad Ali' }),
  ])
  assert.equal(field(mohammed, 'name').status, 'watch')
})

run('Name: clearly different names are a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ name: 'Rajesh Kumar Sharma' }),
    makeDoc({ name: 'Sunita Devi' }),
  ])
  assert.equal(field(result, 'name').status, 'mismatch')
  assert.match(reasons(result, 'name'), /Names are different/)
  assert.equal(result.overall, 'mismatch')
})

run('Date of birth: same date in different valid formats matches', () => {
  const result = compareDetails([
    makeDoc({ dob: '12 Mar 1990' }),
    makeDoc({ dob: '1990-03-12' }),
  ])
  assert.equal(field(result, 'dob').status, 'match')
})

run('Date of birth: ambiguous 12/03/1990 is Watch out, not guessed', () => {
  const result = compareDetails([
    makeDoc({ dob: '12/03/1990' }),
    makeDoc({ dob: '12 Mar 1990' }),
  ])
  assert.equal(field(result, 'dob').status, 'watch')
  assert.match(reasons(result, 'dob'), /ambiguous/)
  assert.match(reasons(result, 'dob'), /12 Mar 1990 or 3 Dec 1990/)
  assert.match(reasons(result, 'dob'), /could match 12 Mar 1990/)
  assert.equal(result.overall, 'watch')
})

run('Date of birth: two ambiguous dates with no common reading are a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ dob: '01/02/1990' }),
    makeDoc({ dob: '15 Mar 1990' }),
  ])
  assert.equal(field(result, 'dob').status, 'mismatch')
})

run('Date of birth: ambiguous date that cannot be the other date is a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ dob: '12/03/1990' }),
    makeDoc({ dob: '15 Jun 1991' }),
  ])
  assert.equal(field(result, 'dob').status, 'mismatch')
  assert.match(reasons(result, 'dob'), /do not match/)
})

run('Date of birth: clearly different valid dates are a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ dob: '12 Mar 1990' }),
    makeDoc({ dob: '12 Mar 1991' }),
  ])
  assert.equal(field(result, 'dob').status, 'mismatch')
  assert.match(reasons(result, 'dob'), /Document 1: 12 Mar 1990/)
  assert.match(reasons(result, 'dob'), /Document 2: 12 Mar 1991/)
})

run('Date of birth: unreadable date is Watch out with a tip', () => {
  const result = compareDetails([
    makeDoc({ dob: 'not a date' }),
    makeDoc({ dob: '12 Mar 1990' }),
  ])
  assert.equal(field(result, 'dob').status, 'watch')
  assert.match(reasons(result, 'dob'), /Could not read the date of birth/)
  assert.match(reasons(result, 'dob'), /12 Mar 1990/)
})

run('Address: Rd/Road and Nr/Near short forms match', () => {
  const result = compareDetails([
    makeDoc({ address: '12, MG Rd., Nr. Shivaji Nagar, Pune 411005' }),
    makeDoc({ address: '12 MG Road Near Shivaji Nagar Pune 411005' }),
  ])
  assert.equal(field(result, 'address').status, 'match')
})

run('Address: reordered words are a match with a word-order reason', () => {
  const result = compareDetails([
    makeDoc({ address: 'MG Road, Shivaji Nagar, Pune 411005' }),
    makeDoc({ address: 'Pune 411005 Shivaji Nagar MG Road' }),
  ])
  assert.equal(field(result, 'address').status, 'match')
  assert.match(reasons(result, 'address'), /different order/)
})

run('Address: a missing word is flagged as Watch out', () => {
  const result = compareDetails([
    makeDoc({ address: '12 MG Road, Pune 411005' }),
    makeDoc({ address: '12 MG Road, Shivaji Nagar, Pune 411005' }),
  ])
  assert.equal(field(result, 'address').status, 'watch')
  assert.match(reasons(result, 'address'), /extra or missing address word/)
  assert.match(reasons(result, 'address'), /shivaji/)
})

run('Address: a slight spelling variant is flagged as Watch out', () => {
  const result = compareDetails([
    makeDoc({ address: '12 MG Road, Shivajee Nagar, Pune 411005' }),
    makeDoc({ address: '12 MG Road, Shivaji Nagar, Pune 411005' }),
  ])
  assert.equal(field(result, 'address').status, 'watch')
  assert.match(reasons(result, 'address'), /Spelling differs slightly/)
})

run('Address: a different PIN code is a Mismatch with a PIN reason', () => {
  const result = compareDetails([
    makeDoc({ address: '12 MG Road, Shivaji Nagar, Pune 411001' }),
    makeDoc({ address: '12 MG Road, Shivaji Nagar, Pune 411002' }),
  ])
  assert.equal(field(result, 'address').status, 'mismatch')
  assert.match(reasons(result, 'address'), /PIN code differs/)
  assert.match(reasons(result, 'address'), /411001/)
  assert.match(reasons(result, 'address'), /411002/)
})

run('Address: completely different addresses are a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ address: '12 MG Road, Pune 411005' }),
    makeDoc({ address: '45 Station Road, Mumbai 400001' }),
  ])
  assert.equal(field(result, 'address').status, 'mismatch')
  assert.match(reasons(result, 'address'), /Addresses look different/)
})

run('Overall status takes the worst field status', () => {
  const mismatch = compareDetails([
    makeDoc({ dob: '12 Mar 1990' }),
    makeDoc({ dob: '12 Mar 1991' }),
  ])
  assert.equal(mismatch.overall, 'mismatch')

  const watch = compareDetails([
    makeDoc({ name: 'R K Sharma' }),
    makeDoc({ name: 'Rajesh Kumar Sharma' }),
  ])
  assert.equal(watch.overall, 'watch')

  const allMatch = compareDetails([makeDoc(), makeDoc()])
  assert.equal(allMatch.overall, 'match')
})

run('Three documents: the odd one out makes the field a Mismatch', () => {
  const result = compareDetails([
    makeDoc({ address: '12 MG Road, Pune 411005' }),
    makeDoc({ address: '12 MG Road, Pune 411005' }),
    makeDoc({ address: '99 MG Road, Pune 411005' }),
  ])
  assert.equal(field(result, 'address').status, 'mismatch')
  assert.match(reasons(result, 'address'), /Document 3/)
  assert.equal(result.overall, 'mismatch')
})

run('Bad input returns a helpful Watch out result and never throws', () => {
  const empty = compareDetails([])
  assert.equal(empty.overall, 'watch')
  assert.equal(empty.documentCount, 0)
  for (const entry of empty.fields) {
    assert.equal(entry.status, 'watch')
    assert.match(entry.reasons.join(' '), /at least two documents/)
  }

  const bad = compareDetails(null)
  assert.equal(bad.overall, 'watch')

  const missing = compareDetails([makeDoc(), {}])
  assert.equal(missing.overall, 'watch')
})

run('Comparing does not modify the input documents', () => {
  const docs = [makeDoc({ name: 'R.K. Sharma' }), makeDoc()]
  const before = JSON.stringify(docs)
  compareDetails(docs)
  assert.equal(JSON.stringify(docs), before)
})

if (failures) {
  console.error(`\n${failures} comparison test(s) failed`)
  process.exit(1)
}

console.log('\nAll comparison tests passed.')
