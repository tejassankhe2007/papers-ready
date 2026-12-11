// Tests for buildChecklist using the real Passport task data.
// Run with: npm run test:logic
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildChecklist } from '../src/utils/buildChecklist.js'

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
      ageGroup: 'adult',
      serviceType: 'normal',
      employment: 'other',
    },
    expected: ['dob', 'identity', 'residence', 'nationality'],
  },
  {
    name: 'Re-issue · Adult · Normal · Not a government employee',
    answers: {
      applicationType: 'reissue',
      ageGroup: 'adult',
      serviceType: 'normal',
      employment: 'other',
    },
    expected: ['dob', 'identity', 'residence', 'nationality', 'oldPassport'],
  },
  {
    name: 'Fresh · Minor · Normal · Not a government employee',
    answers: {
      applicationType: 'fresh',
      ageGroup: 'minor',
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
    name: 'Re-issue · Adult · Tatkaal · Government employee',
    answers: {
      applicationType: 'reissue',
      ageGroup: 'adult',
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
      ageGroup: 'minor',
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

if (failures) {
  console.error(`\n${failures} test group(s) failed`)
  process.exit(1)
}

console.log('\nAll checklist logic tests passed.')
