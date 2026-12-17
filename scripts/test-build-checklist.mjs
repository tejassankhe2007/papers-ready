// Tests for buildChecklist using the real task data.
// Run with: npm run test:logic
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { buildChecklist, calculateReadiness } from '../src/utils/buildChecklist.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)
const tasksById = new Map(tasks.map((task) => [task.id, task]))

const passportCases = [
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

const drivingLicenceCases = [
  {
    name: 'Learner · Private · Adult · Self-practice',
    answers: {
      applicationType: 'learner',
      vehicleType: 'private',
      age: 'adult',
      training: 'other',
    },
    expected: ['ageAddressProof', 'form1', 'photograph'],
  },
  {
    name: 'Learner · Private · 16–17 · Self-practice',
    answers: {
      applicationType: 'learner',
      vehicleType: 'private',
      age: 'minor',
      training: 'other',
    },
    expected: ['ageAddressProof', 'form1', 'photograph', 'parentConsent'],
  },
  {
    name: 'Learner · Transport · 40+ · Driving school',
    answers: {
      applicationType: 'learner',
      vehicleType: 'transport',
      age: 'fortyPlus',
      training: 'school',
    },
    expected: ['ageAddressProof', 'form1', 'photograph', 'form1ATransport'],
  },
  {
    name: 'Permanent · Private · Adult · Self-practice',
    answers: {
      applicationType: 'permanent',
      vehicleType: 'private',
      age: 'adult',
      training: 'other',
    },
    expected: ['ageAddressProof', 'form1', 'photograph', 'learnerLicence'],
  },
  {
    name: 'Permanent · Private · 40+ · Driving school',
    answers: {
      applicationType: 'permanent',
      vehicleType: 'private',
      age: 'fortyPlus',
      training: 'school',
    },
    expected: [
      'ageAddressProof',
      'form1',
      'photograph',
      'learnerLicence',
      'form1AAge',
      'form5',
    ],
  },
  {
    name: 'Permanent · Transport · Adult · Self-practice',
    answers: {
      applicationType: 'permanent',
      vehicleType: 'transport',
      age: 'adult',
      training: 'other',
    },
    expected: [
      'ageAddressProof',
      'form1',
      'photograph',
      'learnerLicence',
      'form1ATransport',
    ],
  },
  {
    name: 'Permanent · Transport · 40+ · Driving school',
    answers: {
      applicationType: 'permanent',
      vehicleType: 'transport',
      age: 'fortyPlus',
      training: 'school',
    },
    expected: [
      'ageAddressProof',
      'form1',
      'photograph',
      'learnerLicence',
      'form1ATransport',
      'form5',
    ],
  },
  {
    name: 'Permanent · Private · 16–17 · Driving school',
    answers: {
      applicationType: 'permanent',
      vehicleType: 'private',
      age: 'minor',
      training: 'school',
    },
    expected: [
      'ageAddressProof',
      'form1',
      'photograph',
      'learnerLicence',
      'form5',
      'parentConsent',
    ],
  },
]

const panCases = [
  {
    name: 'New · Adult · In India',
    answers: { applicationType: 'new', age: 'adult', residence: 'india' },
    expected: ['poi', 'poa', 'podb', 'photographs', 'signature'],
  },
  {
    name: 'New · Minor · In India',
    answers: { applicationType: 'new', age: 'minor', residence: 'india' },
    expected: [
      'poi',
      'poa',
      'podb',
      'photographs',
      'signature',
      'guardianDocs',
    ],
  },
  {
    name: 'New · Adult · Abroad',
    answers: { applicationType: 'new', age: 'adult', residence: 'abroad' },
    expected: [
      'poi',
      'podb',
      'photographs',
      'signature',
      'nriAddressProof',
    ],
  },
  {
    name: 'New · Minor · Abroad',
    answers: { applicationType: 'new', age: 'minor', residence: 'abroad' },
    expected: [
      'poi',
      'podb',
      'photographs',
      'signature',
      'guardianDocs',
      'nriAddressProof',
    ],
  },
  {
    name: 'Correction · Adult · In India',
    answers: {
      applicationType: 'correction',
      age: 'adult',
      residence: 'india',
    },
    expected: [
      'poi',
      'poa',
      'podb',
      'photographs',
      'signature',
      'existingPan',
      'correctionProof',
    ],
  },
  {
    name: 'Correction · Minor · Abroad',
    answers: {
      applicationType: 'correction',
      age: 'minor',
      residence: 'abroad',
    },
    expected: [
      'poi',
      'podb',
      'photographs',
      'signature',
      'existingPan',
      'correctionProof',
      'guardianDocs',
      'nriAddressProof',
    ],
  },
]

const aadhaarCases = [
  {
    name: 'Address · Online · Adult',
    answers: { updateType: 'address', mode: 'online', age: 'adult' },
    expected: ['aadhaarCopy', 'poa', 'registeredMobile'],
  },
  {
    name: 'Address · Centre · Adult',
    answers: { updateType: 'address', mode: 'centre', age: 'adult' },
    expected: ['aadhaarCopy', 'poa'],
  },
  {
    name: 'Address · Centre · Minor',
    answers: { updateType: 'address', mode: 'centre', age: 'minor' },
    expected: ['aadhaarCopy', 'poa', 'guardianConsent'],
  },
  {
    name: 'Name · Centre · Adult',
    answers: { updateType: 'name', mode: 'centre', age: 'adult' },
    expected: ['aadhaarCopy', 'poiName'],
  },
  {
    name: 'Name · Centre · Minor',
    answers: { updateType: 'name', mode: 'centre', age: 'minor' },
    expected: ['aadhaarCopy', 'poiName', 'guardianConsent'],
  },
  {
    name: 'Date of birth · Centre · Adult',
    answers: { updateType: 'dateOfBirth', mode: 'centre', age: 'adult' },
    expected: ['aadhaarCopy', 'dobProof'],
  },
  {
    name: 'Mobile or email · Centre · Adult',
    answers: { updateType: 'mobileOrEmail', mode: 'centre', age: 'adult' },
    expected: ['aadhaarCopy'],
  },
  {
    name: 'Biometric · Centre · Adult',
    answers: { updateType: 'biometric', mode: 'centre', age: 'adult' },
    expected: ['aadhaarCopy'],
  },
]

const voterIdCases = [
  {
    name: 'New · 18+ · Online',
    answers: { applicationType: 'new', age: 'adult', mode: 'online' },
    expected: [
      'form6Declaration',
      'photo',
      'ageProof',
      'addressProof',
      'onlineUploads',
    ],
  },
  {
    name: 'New · 18+ · Office',
    answers: { applicationType: 'new', age: 'adult', mode: 'office' },
    expected: [
      'form6Declaration',
      'photo',
      'ageProof',
      'addressProof',
      'offlineCopies',
    ],
  },
  {
    name: 'New · 17 turning 18 · Online',
    answers: { applicationType: 'new', age: 'young', mode: 'online' },
    expected: [
      'form6Declaration',
      'photo',
      'ageProof',
      'addressProof',
      'onlineUploads',
    ],
  },
  {
    name: 'New · 17 turning 18 · Office',
    answers: { applicationType: 'new', age: 'young', mode: 'office' },
    expected: [
      'form6Declaration',
      'photo',
      'ageProof',
      'addressProof',
      'offlineCopies',
    ],
  },
  {
    name: 'Correction · 18+ · Online',
    answers: { applicationType: 'correction', age: 'adult', mode: 'online' },
    expected: ['form8', 'existingEpic', 'correctionProof', 'onlineUploads'],
  },
  {
    name: 'Correction · 18+ · Office',
    answers: { applicationType: 'correction', age: 'adult', mode: 'office' },
    expected: ['form8', 'existingEpic', 'correctionProof', 'offlineCopies'],
  },
  {
    name: 'Correction · 17 turning 18 · Online',
    answers: { applicationType: 'correction', age: 'young', mode: 'online' },
    expected: ['form8', 'existingEpic', 'correctionProof', 'onlineUploads'],
  },
  {
    name: 'Correction · 17 turning 18 · Office',
    answers: { applicationType: 'correction', age: 'young', mode: 'office' },
    expected: ['form8', 'existingEpic', 'correctionProof', 'offlineCopies'],
  },
  {
    name: 'Replacement · 18+ · Online',
    answers: { applicationType: 'replacement', age: 'adult', mode: 'online' },
    expected: ['form8', 'existingEpic', 'replacementProof', 'onlineUploads'],
  },
  {
    name: 'Replacement · 18+ · Office',
    answers: { applicationType: 'replacement', age: 'adult', mode: 'office' },
    expected: ['form8', 'existingEpic', 'replacementProof', 'offlineCopies'],
  },
  {
    name: 'Replacement · 17 turning 18 · Online',
    answers: { applicationType: 'replacement', age: 'young', mode: 'online' },
    expected: ['form8', 'existingEpic', 'replacementProof', 'onlineUploads'],
  },
  {
    name: 'Replacement · 17 turning 18 · Office',
    answers: { applicationType: 'replacement', age: 'young', mode: 'office' },
    expected: ['form8', 'existingEpic', 'replacementProof', 'offlineCopies'],
  },
]

const incomeCertificateCases = [
  {
    name: 'Adult · general purpose',
    answers: { applicantAge: 'adult', purpose: 'general', applicationStage: 'preparing' },
    expected: ['identityProof', 'addressProof', 'selfDeclaration'],
  },
  {
    name: 'Minor · medical facility',
    answers: { applicantAge: 'minor', purpose: 'medical', applicationStage: 'preparing' },
    expected: ['identityProof', 'addressProof', 'selfDeclaration', 'minorAgeProof', 'medicalCertificate'],
  },
]

const rationCardCases = [
  {
    name: 'New card',
    answers: { requestType: 'newCard', cardCategory: 'yellow', applicationStage: 'preparing' },
    expected: ['newCardAddressProof', 'form1'],
  },
  {
    name: 'Change address',
    answers: { requestType: 'addressChange', cardCategory: 'unknown', applicationStage: 'preparing' },
    expected: ['addressChangeProof', 'form14'],
  },
  {
    name: 'Add a child under 16',
    answers: { requestType: 'addChild', cardCategory: 'unknown', applicationStage: 'preparing' },
    expected: ['childBirthCertificate', 'form8'],
  },
]

const domicileCertificateCases = [
  {
    name: 'Adult · Talathi residence proof',
    answers: { applicantAge: 'adult', residenceEvidence: 'talathi', applicationStage: 'preparing' },
    expected: ['identityProof', 'addressProof', 'residenceProofTalathi', 'selfDeclaration'],
  },
  {
    name: 'Minor · Gram Sevak residence proof',
    answers: { applicantAge: 'minor', residenceEvidence: 'gramSevak', applicationStage: 'preparing' },
    expected: ['identityProof', 'addressProof', 'residenceProofGramSevak', 'selfDeclaration', 'minorAgeProof'],
  },
]

const casesByTask = [
  { taskId: 'passport', cases: passportCases },
  { taskId: 'driving-licence', cases: drivingLicenceCases },
  { taskId: 'pan', cases: panCases },
  { taskId: 'aadhaar-update', cases: aadhaarCases },
  { taskId: 'voter-id', cases: voterIdCases },
  { taskId: 'income-certificate', cases: incomeCertificateCases },
  { taskId: 'ration-card', cases: rationCardCases },
  { taskId: 'domicile-certificate', cases: domicileCertificateCases },
]

let failures = 0

for (const group of casesByTask) {
  const task = tasksById.get(group.taskId)
  if (!task) {
    failures += 1
    console.log(`FAIL  Missing task data: ${group.taskId}`)
    continue
  }

  for (const testCase of group.cases) {
    const ids = buildChecklist(task, testCase.answers).map((doc) => doc.id)
    const passed =
      ids.length === testCase.expected.length &&
      ids.every((id, index) => id === testCase.expected[index])

    if (!passed) failures += 1

    console.log(`${passed ? 'PASS' : 'FAIL'}  ${task.name} — ${testCase.name}`)
    console.log(`      got:      ${ids.join(', ')}`)
    if (!passed) console.log(`      expected: ${testCase.expected.join(', ')}`)
  }
}

// Guard rails: bad input must not throw.
const unknownTask = buildChecklist({ id: 'nope' }, {})
console.log(`\n${unknownTask.length === 0 ? 'PASS' : 'FAIL'}  Unknown task returns an empty list`)
if (unknownTask.length !== 0) failures += 1

for (const task of tasks) {
  const unconditional = (task.documents ?? []).filter(
    (doc) => !doc.showIf || Object.keys(doc.showIf).length === 0,
  )
  const missingAnswers = buildChecklist(task, undefined)
  const onlyUnconditional =
    missingAnswers.length === unconditional.length &&
    missingAnswers.every((doc) => !doc.showIf || Object.keys(doc.showIf).length === 0)

  console.log(
    `${onlyUnconditional ? 'PASS' : 'FAIL'}  ${task.name} — missing answers keep only unconditional documents (${missingAnswers.length})`,
  )
  if (!onlyUnconditional) failures += 1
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
