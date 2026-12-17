// Tests for shareLink helpers. Run with: npm run test:share
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import {
  buildChecklistPath,
  buildShareUrl,
  decodeSharePayload,
  normalizeAnswers,
  validateAnswers,
} from '../src/utils/shareLink.js'
import { buildChecklist } from '../src/utils/buildChecklist.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)
const passport = tasks.find((task) => task.id === 'passport')
const voterId = tasks.find((task) => task.id === 'voter-id')

const passportAnswers = {
  employment: 'other',
  applicationType: 'fresh',
  serviceType: 'normal',
  age: 'adult',
}

const voterAnswers = {
  mode: 'online',
  applicationType: 'new',
  age: 'adult',
}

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

run('Builds a checklist path in question order', () => {
  assert.equal(
    buildChecklistPath(passport, passportAnswers),
    '/task/passport/checklist?applicationType=fresh&age=adult&serviceType=normal&employment=other',
  )
})

run('Builds a Voter ID path from the same task data', () => {
  assert.equal(
    buildChecklistPath(voterId, voterAnswers),
    '/task/voter-id/checklist?applicationType=new&age=adult&mode=online',
  )
})

run('Drops query parameters the task did not ask for', () => {
  const path = buildChecklistPath(passport, {
    ...passportAnswers,
    name: 'Asha',
    aadhaar: '1234 5678 9012',
    utm_source: 'whatsapp',
  })
  assert.equal(path.includes('Asha'), false)
  assert.equal(path.includes('1234'), false)
  assert.equal(path.includes('utm_source'), false)
  assert.equal(path.includes('applicationType=fresh'), true)
})

run('Normalizes answers to the task question order', () => {
  const normalized = normalizeAnswers(passport, passportAnswers)
  assert.deepEqual(Object.keys(normalized), [
    'applicationType',
    'age',
    'serviceType',
    'employment',
  ])
})

run('Builds an absolute share URL', () => {
  const url = new URL(buildShareUrl(passport, passportAnswers, 'https://papers.example'))
  assert.equal(url.origin, 'https://papers.example')
  assert.equal(url.pathname, '/task/passport/checklist')
  assert.equal(url.searchParams.get('s'), 'passport')
  assert.deepEqual(decodeSharePayload(url.searchParams.get('a')), passportAnswers)
  assert.deepEqual(decodeSharePayload(url.searchParams.get('c')), [])
})

run('Trims a trailing slash from the origin', () => {
  const url = new URL(buildShareUrl(voterId, voterAnswers, 'https://papers.example/'))
  assert.equal(url.origin, 'https://papers.example')
  assert.equal(url.searchParams.get('s'), 'voter-id')
  assert.deepEqual(decodeSharePayload(url.searchParams.get('a')), voterAnswers)
})

run('Returns an in-app path when no origin is given', () => {
  const url = new URL(buildShareUrl(voterId, voterAnswers), 'https://papers.example')
  assert.equal(url.pathname, '/task/voter-id/checklist')
  assert.equal(url.searchParams.get('s'), 'voter-id')
  assert.deepEqual(decodeSharePayload(url.searchParams.get('a')), voterAnswers)
})

run('Includes checked document ids in a URL-safe share payload', () => {
  const checked = ['identity', 'address-proof']
  const url = new URL(
    buildShareUrl(voterId, voterAnswers, 'https://papers.example', checked),
  )
  assert.match(url.searchParams.get('a'), /^[A-Za-z0-9_-]+$/)
  assert.match(url.searchParams.get('c'), /^[A-Za-z0-9_-]+$/)
  assert.deepEqual(decodeSharePayload(url.searchParams.get('c')), checked)
})

run('Rebuilds documents and checked items from a receiver link', () => {
  const documents = buildChecklist(passport, passportAnswers)
  assert.ok(documents.length > 0)
  const checked = [documents[0].id]
  const url = new URL(
    buildShareUrl(passport, passportAnswers, 'https://papers.example', checked),
  )
  const receiverAnswers = decodeSharePayload(url.searchParams.get('a'))
  const receiverDocuments = buildChecklist(passport, receiverAnswers)
  const receiverChecked = decodeSharePayload(url.searchParams.get('c'))

  assert.deepEqual(validateAnswers(passport, receiverAnswers).isValid, true)
  assert.deepEqual(receiverDocuments.map(({ id }) => id), documents.map(({ id }) => id))
  assert.deepEqual(receiverChecked, checked)
})

run('Refreshes the share URL when checked items change', () => {
  const documents = buildChecklist(passport, passportAnswers)
  const initiallyUnchecked = new URL(
    buildShareUrl(passport, passportAnswers, 'https://papers.example', []),
  )
  const checked = [documents[0].id]
  const afterChecking = new URL(
    buildShareUrl(passport, passportAnswers, 'https://papers.example', checked),
  )
  assert.notEqual(initiallyUnchecked.searchParams.get('c'), afterChecking.searchParams.get('c'))
  assert.deepEqual(decodeSharePayload(afterChecking.searchParams.get('c')), checked)
})

run('Accepts a complete, valid answer set', () => {
  assert.deepEqual(validateAnswers(passport, passportAnswers), {
    isValid: true,
    missing: [],
    invalid: [],
  })
})

run('Reports missing answers', () => {
  assert.deepEqual(validateAnswers(passport, { applicationType: 'fresh' }), {
    isValid: false,
    missing: ['age', 'serviceType', 'employment'],
    invalid: [],
  })
})

run('Reports answers that are not real options', () => {
  assert.deepEqual(
    validateAnswers(passport, {
      ...passportAnswers,
      age: 'robot',
      employment: '',
    }),
    {
      isValid: false,
      missing: ['employment'],
      invalid: ['age'],
    },
  )
})

run('Handles an unknown task safely', () => {
  assert.deepEqual(validateAnswers({ id: 'nope' }, {}), {
    isValid: false,
    missing: [],
    invalid: [],
  })
  assert.equal(buildChecklistPath({ id: 'nope' }, {}), '/task/nope/checklist')
})

run('Handles null answers safely', () => {
  assert.deepEqual(normalizeAnswers(passport, null), {})
  assert.equal(validateAnswers(passport, null).isValid, false)
  assert.equal(
    buildChecklistPath(passport, null),
    '/task/passport/checklist',
  )
})

run('Does not leak extra values into a share URL', () => {
  const shareUrl = buildShareUrl(
    voterId,
    { ...voterAnswers, phone: '9999999999' },
    'https://papers.example',
  )
  assert.equal(shareUrl.includes('phone'), false)
  assert.equal(shareUrl.includes('9999999999'), false)
})

if (failures) {
  console.error(`\n${failures} share-link test(s) failed`)
  process.exit(1)
}

console.log('\nAll share-link tests passed.')
