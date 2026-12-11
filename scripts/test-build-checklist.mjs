// Tests for buildChecklist using the real Passport task data.
// Run with: npm run test:logic
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildChecklist, calculateReadiness } from '../src/utils/buildChecklist.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)
const passport = tasks.find((task) => task.id === 'passport')

const cases = [
  {
    name: 'Fresh · Adult · Normal · Not a government employee',
    answers: {
      applicationType: 'fresh',
      age: 'adult',
      serviceType: 'normal',
      employment: 'other',
    },
    expected: ['dob', 'identity', 'residence', 'nationality'],
  },
  {
    name: 'Renewal · Adult · Normal · Not a government employee',
    answers: {
      applicationType: 'renewal',
      age: 'adult',
      serviceType: 'normal',
      employment: 'other',
    },
    expected: ['dob', 'identity', 'residence', 'nationality', 'oldPassport'],
  },
  {
    name: 'Fresh · Minor · Normal · Not a government employee',
    answers: {
      applicationType: 'fresh',
      age: 'minor',
      serviceType: 'normal',
      employment: 'other',
    },
    expected: [
      'dob',
      'identity',
      'residence',
      'nationality',
      'parentsPassport',
      'parentAddress',
    ],
  },
  {
    name: 'Renewal · Adult · Tatkaal · Government employee',
    answers: {
      applicationType: 'renewal',
      age: 'adult',
      serviceType: 'tatkaal',
      employment: 'government',
    },
    expected: [
      'dob',
      'identity',
      'residence',
      'nationality',
      'oldPassport',
      'governmentNoc',
      'tatkaalDocuments',
    ],
  },
  {
    name: 'Fresh · Minor · Tatkaal · Government employee',
    answers: {
      applicationType: 'fresh',
      age: 'minor',
      serviceType: 'tatkaal',
      employment: 'government',
    },
    expected: [
      'dob',
      'identity',
      'residence',
      'nationality',
      'parentsPassport',
      'parentAddress',
      'governmentNoc',
      'tatkaalDocuments',
    ],
  },
]

let failures = 0

for (const testCase of cases) {
  const ids = buildChecklist(passport, testCase.answers).map((doc) => doc.id)
  const passed =
    ids.length === testCase.expected.length &&
    ids.every((id, index) => id === testCase.expected[index])

  if (!passed) failures += 1

  console.log(`${passed ? 'PASS' : 'FAIL'}  ${testCase.name}`)
  console.log(`      got:      ${ids.join(', ')}`)
  if (!passed) console.log(`      expected: ${testCase.expected.join(', ')}`)
}

// Guard rails: bad input must not throw.
const unknownTask = buildChecklist({ id: 'nope' }, {})
const emptyAnswers = buildChecklist(passport, undefined)
const alwaysShown = emptyAnswers.every((doc) => !doc.showIf || Object.keys(doc.showIf).length === 0)

console.log(`\n${unknownTask.length === 0 ? 'PASS' : 'FAIL'}  Unknown task returns an empty list`)
console.log(`${emptyAnswers.length === 4 ? 'PASS' : 'FAIL'}  Missing answers keep only unconditional documents (${emptyAnswers.length})`)
console.log(`${alwaysShown ? 'PASS' : 'FAIL'}  Missing answers never keep conditional documents`)

if (unknownTask.length !== 0 || emptyAnswers.length !== 4 || !alwaysShown) {
  failures += 1
}

// Readiness must be safe at 0 documents and must ignore stale/duplicate ticks.
const readinessCases = [
  {
    name: 'Empty checklist is 0% ready',
    checkedIds: [],
    documents: [],
    expected: { checkedCount: 0, totalCount: 0, percent: 0, isReady: false },
  },
  {
    name: 'No ticks gives 0%',
    checkedIds: [],
    documents: [{ id: 'a' }, { id: 'b' }],
    expected: { checkedCount: 0, totalCount: 2, percent: 0, isReady: false },
  },
  {
    name: 'One of two ticks gives 50%',
    checkedIds: ['a'],
    documents: [{ id: 'a' }, { id: 'b' }],
    expected: { checkedCount: 1, totalCount: 2, percent: 50, isReady: false },
  },
  {
    name: 'All ticks gives 100% and ready',
    checkedIds: ['a', 'b'],
    documents: [{ id: 'a' }, { id: 'b' }],
    expected: { checkedCount: 2, totalCount: 2, percent: 100, isReady: true },
  },
  {
    name: 'Duplicate and stale ids are ignored',
    checkedIds: ['a', 'a', 'stale'],
    documents: [{ id: 'a' }, { id: 'b' }],
    expected: { checkedCount: 1, totalCount: 2, percent: 50, isReady: false },
  },
  {
    name: 'Bad input does not throw',
    checkedIds: null,
    documents: null,
    expected: { checkedCount: 0, totalCount: 0, percent: 0, isReady: false },
  },
]

for (const testCase of readinessCases) {
  const actual = calculateReadiness(testCase.checkedIds, testCase.documents)
  const passed =
    actual.checkedCount === testCase.expected.checkedCount &&
    actual.totalCount === testCase.expected.totalCount &&
    actual.percent === testCase.expected.percent &&
    actual.isReady === testCase.expected.isReady

  if (!passed) failures += 1

  console.log(`${passed ? 'PASS' : 'FAIL'}  ${testCase.name}`)
  if (!passed) {
    console.log(`      got:      ${JSON.stringify(actual)}`)
    console.log(`      expected: ${JSON.stringify(testCase.expected)}`)
  }
}

if (failures) {
  console.error(`\n${failures} test group(s) failed`)
  process.exit(1)
}

console.log('\nAll checklist logic tests passed.')
