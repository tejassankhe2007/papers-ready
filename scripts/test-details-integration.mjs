// End-to-end tests for the Details-Match Checker (Step 5).
// Run with: npm run test:details-integration
// Uses only made-up sample data.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compareDetails } from '../src/utils/compareDetails.js'
import {
  createInitialDetailDocs,
  validateDetailsDocs,
} from '../src/utils/detailsForm.js'
import {
  checkFormats,
  verhoeffCheckDigit,
} from '../src/utils/formatChecks.js'
import { UI_STRINGS } from '../src/i18n/translations.js'

const here = dirname(fileURLToPath(import.meta.url))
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

function makeAadhaar(base11) {
  return `${base11}${verhoeffCheckDigit(base11)}`
}

function fillDocs(overrides = []) {
  const docs = createInitialDetailDocs()
  docs[0] = {
    ...docs[0],
    name: 'RAJESH KUMAR SHARMA',
    dob: '1990-03-12',
    address: '12, MG Rd., Nr. Shivaji Nagar, Pune 411005',
  }
  docs[1] = {
    ...docs[1],
    name: 'Rajesh Kumar Sharma',
    dob: '12 Mar 1990',
    address: '12 MG Road Near Shivaji Nagar Pune 411005',
  }
  overrides.forEach((values, index) => {
    if (values && docs[index]) docs[index] = { ...docs[index], ...values }
  })
  return docs
}

// --- Full flow: form -> validation -> comparison ---------------------------

run('Full flow: valid filled form compares to Match', () => {
  const docs = fillDocs()
  assert.equal(validateDetailsDocs(docs).isValid, true)

  const result = compareDetails(docs)
  assert.equal(result.documentCount, 2)
  assert.equal(result.overall, 'match')
  assert.deepEqual(
    result.fields.map((entry) => [entry.field, entry.status]),
    [
      ['name', 'match'],
      ['dob', 'match'],
      ['address', 'match'],
    ],
  )
})

run('Full flow: blank form fails before comparison can be trusted', () => {
  const docs = createInitialDetailDocs()
  const validation = validateDetailsDocs(docs)
  assert.equal(validation.isValid, false)
  assert.deepEqual(validation.errors, [
    { name: true, dob: true, address: true },
    { name: true, dob: true, address: true },
  ])
})

run('Full flow: ambiguous date and short name produce Watch out overall', () => {
  const docs = fillDocs([
    { dob: '12/03/1990', name: 'R. K. Sharma' },
    { dob: '12 Mar 1990', name: 'Rajesh Kumar Sharma' },
  ])
  assert.equal(validateDetailsDocs(docs).isValid, true)

  const result = compareDetails(docs)
  assert.equal(result.overall, 'watch')
  const name = result.fields.find((entry) => entry.field === 'name')
  const dob = result.fields.find((entry) => entry.field === 'dob')
  assert.equal(name.status, 'watch')
  assert.equal(dob.status, 'watch')
  assert.match(dob.reasons.join(' '), /12 Mar 1990/)
})

run('Full flow: different PIN code produces Mismatch overall', () => {
  const docs = fillDocs([
    {},
    { address: '12 MG Road Near Shivaji Nagar Pune 411006' },
  ])
  const result = compareDetails(docs)
  assert.equal(result.overall, 'mismatch')
  const address = result.fields.find((entry) => entry.field === 'address')
  assert.equal(address.status, 'mismatch')
  assert.match(address.reasons.join(' '), /PIN code differs/)
})

run('Full flow: three documents compare against Document 1', () => {
  const docs = fillDocs([{ name: 'Rajesh Sharma' }])
  docs.push({
    ...docs[0],
    key: 'third-doc',
    docType: 'voter-id',
    name: 'Rajesh Kumar Sharma',
  })
  assert.equal(validateDetailsDocs(docs).isValid, true)

  const result = compareDetails(docs)
  assert.equal(result.documentCount, 3)
  assert.equal(result.overall, 'watch')
})

run('Full flow: comparison never changes the typed form values', () => {
  const docs = fillDocs([{ dob: '12/03/1990' }])
  const before = JSON.stringify(docs)

  compareDetails(docs)
  compareDetails(docs)

  assert.equal(JSON.stringify(docs), before)
  assert.equal(docs[0].name, 'RAJESH KUMAR SHARMA')
  assert.equal(docs[0].dob, '12/03/1990')
  assert.equal(docs[0].address, '12, MG Rd., Nr. Shivaji Nagar, Pune 411005')
})

// --- Format checks alongside details --------------------------------------

run('Full flow: all four format checks accept made-up valid values', () => {
  const aadhaar = makeAadhaar('23456789012')
  assert.equal(aadhaar.length, 12)

  const results = checkFormats({
    pan: 'abcde1234f',
    aadhaar,
    pin: '411005',
    ifsc: 'sbin0001234',
  })

  for (const field of ['pan', 'aadhaar', 'pin', 'ifsc']) {
    assert.equal(results[field].status, 'valid', field)
  }
})

run('Full flow: format checks never change their input text', () => {
  const inputs = {
    pan: ' abcde1234f ',
    aadhaar: '2345 6789 0124',
    pin: ' 411005 ',
    ifsc: ' sbin0001234 ',
  }
  const before = JSON.stringify(inputs)

  checkFormats(inputs)

  assert.equal(JSON.stringify(inputs), before)
})

// --- Privacy and copy guards ----------------------------------------------

run('Feature files never touch browser storage, cookies, network or URL params', () => {
  const featureFiles = [
    '../src/context/CheckSessionProvider.jsx',
    '../src/context/useCheckSession.js',
    '../src/pages/DetailsCheck.jsx',
    '../src/components/DetailsResult.jsx',
    '../src/components/FormatChecks.jsx',
    '../src/utils/detailsForm.js',
    '../src/utils/normaliseDetails.js',
    '../src/utils/compareDetails.js',
    '../src/utils/formatChecks.js',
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

run('Every Feature 1 translation key exists in English and Hindi', () => {
  const sourceFiles = [
    '../src/pages/DetailsCheck.jsx',
    '../src/components/DetailsResult.jsx',
    '../src/components/FormatChecks.jsx',
    '../src/components/Navbar.jsx',
    '../src/components/Footer.jsx',
  ]
  const keys = new Set(['common.detailsCheck'])

  for (const relativePath of sourceFiles) {
    const source = readFileSync(join(here, relativePath), 'utf8')
    const matches = source.match(
      /(?:detailsCheck|formatCheck)\.[A-Za-z0-9_]+/g,
    )
    for (const key of matches ?? []) keys.add(key)
  }

  assert.ok(keys.size > 40)
  for (const language of ['en', 'hi']) {
    for (const key of keys) {
      const value = UI_STRINGS[language]?.[key]
      assert.equal(
        typeof value === 'string' && value.trim().length > 0,
        true,
        `Missing ${language} translation: ${key}`,
      )
    }
  }
})

if (failures) {
  console.error(`\n${failures} integration test(s) failed`)
  process.exit(1)
}

console.log('\nAll Details-Match Checker integration tests passed.')
