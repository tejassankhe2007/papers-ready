// Tests for question-flow persistence. Run with: npm run test:draft
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import {
  buildDraftKey,
  clearDraft,
  readDraft,
  sanitizeDraft,
  writeDraft,
} from '../src/utils/questionDraft.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)

const passport = tasks.find((task) => task.id === 'passport')
const pan = tasks.find((task) => task.id === 'pan')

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

function createStorage(initial = {}) {
  const values = new Map(Object.entries(initial))
  return {
    values,
    getItem(key) {
      return values.has(key) ? values.get(key) : null
    },
    setItem(key, value) {
      values.set(key, String(value))
    },
    removeItem(key) {
      values.delete(key)
    },
  }
}

const passportAnswers = {
  applicationType: 'renewal',
  age: 'adult',
  serviceType: 'tatkaal',
  employment: 'government',
}

run('Each task gets its own draft key', () => {
  assert.equal(buildDraftKey('passport'), 'papers-ready:draft:v1:passport')
  assert.notEqual(buildDraftKey('passport'), buildDraftKey('pan'))
  assert.equal(buildDraftKey(''), 'papers-ready:draft:v1:unknown')
  assert.equal(buildDraftKey(null), 'papers-ready:draft:v1:unknown')
})

run('Answers and position survive a round trip', () => {
  const storage = createStorage()
  assert.equal(
    writeDraft(storage, passport, { answers: passportAnswers, currentIndex: 3 }),
    true,
  )

  const restored = readDraft(storage, passport)
  assert.equal(restored.ok, true)
  assert.deepEqual(restored.answers, passportAnswers)
  assert.equal(restored.currentIndex, 3)
})

run('A second task never sees the first task answers', () => {
  const storage = createStorage()
  writeDraft(storage, passport, { answers: passportAnswers, currentIndex: 2 })

  const otherDraft = readDraft(storage, pan)
  assert.deepEqual(otherDraft.answers, {})
  assert.equal(otherDraft.currentIndex, 0)
})

run('Answers for another service are dropped', () => {
  const storage = createStorage({
    [buildDraftKey('passport')]: JSON.stringify({
      answers: { applicationType: 'renewal', updateType: 'address' },
      currentIndex: 1,
    }),
  })

  const restored = readDraft(storage, passport)
  assert.deepEqual(restored.answers, { applicationType: 'renewal' })
})

run('Answers that are not real options are dropped', () => {
  const storage = createStorage({
    [buildDraftKey('passport')]: JSON.stringify({
      answers: { applicationType: 'robot', age: 'adult' },
      currentIndex: 1,
    }),
  })

  const restored = readDraft(storage, passport)
  assert.deepEqual(restored.answers, { age: 'adult' })
})

run('The saved position is kept when nothing before it is missing', () => {
  const restored = sanitizeDraft(passport, {
    answers: { applicationType: 'renewal', age: 'adult' },
    currentIndex: 1,
  })
  assert.equal(restored.currentIndex, 1)
})

run('A position that would skip an unanswered question is corrected', () => {
  const restored = sanitizeDraft(passport, {
    answers: { applicationType: 'renewal' },
    currentIndex: 3,
  })
  assert.equal(restored.currentIndex, 1)
})

run('No answers starts at the first question', () => {
  assert.equal(sanitizeDraft(passport, {}).currentIndex, 0)
  assert.equal(sanitizeDraft(passport, null).currentIndex, 0)
})

run('A fully answered draft stays on the last question', () => {
  const restored = sanitizeDraft(passport, {
    answers: passportAnswers,
  })
  assert.equal(restored.currentIndex, passport.questions.length - 1)
})

run('An explicit saved position is honoured when it is reachable', () => {
  const restored = sanitizeDraft(passport, {
    answers: passportAnswers,
    currentIndex: 1,
  })
  assert.equal(restored.currentIndex, 1)
})

run('A position outside the question list is ignored', () => {
  const restored = sanitizeDraft(passport, {
    answers: { applicationType: 'renewal' },
    currentIndex: 99,
  })
  assert.equal(restored.currentIndex, 1)
})

run('Corrupt JSON is reported and returns an empty draft', () => {
  const storage = createStorage({
    [buildDraftKey('passport')]: '{not json',
  })
  const restored = readDraft(storage, passport)
  assert.equal(restored.ok, false)
  assert.deepEqual(restored.answers, {})
  assert.equal(restored.currentIndex, 0)
})

run('Non-object JSON is handled safely', () => {
  const storage = createStorage({
    [buildDraftKey('passport')]: JSON.stringify(['renewal']),
  })
  const restored = readDraft(storage, passport)
  assert.deepEqual(restored.answers, {})
  assert.equal(restored.currentIndex, 0)
})

run('A missing key is a clean empty draft', () => {
  const restored = readDraft(createStorage(), passport)
  assert.equal(restored.ok, true)
  assert.deepEqual(restored.answers, {})
})

run('Blocked storage never throws', () => {
  const broken = {
    getItem() {
      throw new Error('blocked')
    },
    setItem() {
      throw new Error('blocked')
    },
    removeItem() {
      throw new Error('blocked')
    },
  }

  assert.equal(readDraft(broken, passport).ok, false)
  assert.equal(
    writeDraft(broken, passport, { answers: passportAnswers, currentIndex: 0 }),
    false,
  )
  assert.equal(clearDraft(broken, 'passport'), false)
  assert.equal(readDraft(null, passport).ok, false)
  assert.equal(writeDraft(null, passport, {}), false)
})

run('Writing sanitizes before saving', () => {
  const storage = createStorage()
  writeDraft(storage, passport, {
    answers: { applicationType: 'robot', age: 'adult' },
    currentIndex: 2,
  })

  const saved = JSON.parse(storage.getItem(buildDraftKey('passport')))
  assert.deepEqual(saved.answers, { age: 'adult' })
  assert.equal(saved.currentIndex, 0)
})

run('Clearing one draft leaves the other task alone', () => {
  const storage = createStorage()
  writeDraft(storage, passport, { answers: passportAnswers, currentIndex: 0 })
  writeDraft(storage, pan, {
    answers: { applicationType: 'new' },
    currentIndex: 0,
  })

  assert.equal(clearDraft(storage, 'passport'), true)
  assert.deepEqual(readDraft(storage, passport).answers, {})
  assert.deepEqual(readDraft(storage, pan).answers, { applicationType: 'new' })
})

run('A draft with no task id is refused', () => {
  const storage = createStorage()
  assert.equal(writeDraft(storage, null, { answers: {} }), false)
  assert.equal(storage.values.size, 0)
})

if (failures) {
  console.error(`\n${failures} question draft test(s) failed`)
  process.exit(1)
}

console.log('\nAll question draft tests passed.')
