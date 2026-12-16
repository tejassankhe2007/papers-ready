// Tests for the Details-Match Checker form helpers (Step 1).
// Run with: npm run test:details-form
// Uses only made-up sample data.
import assert from 'node:assert/strict'
import {
  DETAIL_DOC_TYPES,
  MAX_DETAIL_DOCS,
  MIN_DETAIL_DOCS,
  canAddDetailDoc,
  canRemoveDetailDoc,
  createDetailDoc,
  createInitialDetailDocs,
  pickNextDocType,
  validateDetailDoc,
  validateDetailsDocs,
} from '../src/utils/detailsForm.js'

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

const filledPan = {
  key: 'a',
  docType: 'pan',
  name: 'RAJESH KUMAR SHARMA',
  dob: '12/03/1990',
  address: '12, MG Road, Pune 411001',
}

const filledVoter = {
  key: 'b',
  docType: 'voter-id',
  name: 'Rajesh Kumar Sharma',
  dob: '12 Mar 1990',
  address: '12 MG Rd, Pune 411001',
}

run('Only PAN Card and Voter ID are supported for now', () => {
  assert.deepEqual(DETAIL_DOC_TYPES, ['pan', 'voter-id'])
})

run('Form starts with two blank entries: PAN Card and Voter ID', () => {
  const docs = createInitialDetailDocs()
  assert.equal(docs.length, 2)
  assert.deepEqual(
    docs.map((doc) => doc.docType),
    ['pan', 'voter-id'],
  )
  for (const doc of docs) {
    assert.equal(doc.name, '')
    assert.equal(doc.dob, '')
    assert.equal(doc.address, '')
  }
})

run('Every entry gets its own stable key', () => {
  const first = createDetailDoc('pan')
  const second = createDetailDoc('pan')
  assert.notEqual(first.key, second.key)
})

run('An unknown document type falls back to a supported one', () => {
  assert.equal(createDetailDoc('aadhaar').docType, 'pan')
  assert.equal(createDetailDoc().docType, 'pan')
})

run('pickNextDocType avoids repeating a type already in the form', () => {
  assert.equal(pickNextDocType([{ docType: 'pan' }]), 'voter-id')
  assert.equal(pickNextDocType([{ docType: 'voter-id' }]), 'pan')
  assert.equal(pickNextDocType([]), 'pan')
})

run('Two complete documents are valid', () => {
  const result = validateDetailsDocs([filledPan, filledVoter])
  assert.equal(result.isValid, true)
  assert.equal(result.docCountError, false)
  assert.deepEqual(result.errors, [{}, {}])
})

run('Blank fields are reported per document and field', () => {
  const result = validateDetailsDocs([
    { ...filledPan, name: '   ' },
    { ...filledVoter, dob: '', address: '' },
  ])
  assert.equal(result.isValid, false)
  assert.deepEqual(result.errors[0], { name: true })
  assert.deepEqual(result.errors[1], { dob: true, address: true })
})

run('An unsupported document type is reported', () => {
  const result = validateDetailsDocs([
    { ...filledPan, docType: 'passport' },
    filledVoter,
  ])
  assert.equal(result.isValid, false)
  assert.deepEqual(result.errors[0], { docType: true })
})

run('Fewer than two documents is invalid', () => {
  const result = validateDetailsDocs([filledPan])
  assert.equal(result.isValid, false)
  assert.equal(result.docCountError, true)
})

run('More than the maximum number of documents is invalid', () => {
  const tooMany = Array.from({ length: MAX_DETAIL_DOCS + 1 }, () => ({
    ...filledPan,
  }))
  const result = validateDetailsDocs(tooMany)
  assert.equal(result.isValid, false)
  assert.equal(result.docCountError, true)
})

run('Empty or bad input never throws', () => {
  assert.equal(validateDetailsDocs(undefined).isValid, false)
  assert.equal(validateDetailsDocs([]).isValid, false)
  assert.equal(validateDetailDoc(null).name, true)
  assert.equal(validateDetailDoc(null).dob, true)
  assert.equal(validateDetailDoc(null).address, true)
  assert.equal(validateDetailDoc(null).docType, true)
})

run('Add and remove limits follow the 2 to 4 rule', () => {
  const two = createInitialDetailDocs()
  assert.equal(MIN_DETAIL_DOCS, 2)
  assert.equal(canAddDetailDoc(two), true)
  assert.equal(canRemoveDetailDoc(two), false)

  const four = Array.from({ length: MAX_DETAIL_DOCS }, () =>
    createDetailDoc('pan'),
  )
  assert.equal(canAddDetailDoc(four), false)
  assert.equal(canRemoveDetailDoc(four), true)
  assert.equal(canAddDetailDoc(null), false)
  assert.equal(canRemoveDetailDoc(null), false)
})

if (failures) {
  console.error(`\n${failures} details-form test(s) failed`)
  process.exit(1)
}

console.log('\nAll details-form tests passed.')
