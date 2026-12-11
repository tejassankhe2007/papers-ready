// Tests for checklistStorage. Run with: npm run test:storage
import {
  buildChecklistStorageKey,
  clearCheckedIds,
  readCheckedIds,
  sanitizeCheckedIds,
  writeCheckedIds,
} from '../src/utils/checklistStorage.js'

class MemoryStorage {
  constructor() {
    this.data = new Map()
  }

  getItem(key) {
    return this.data.has(key) ? this.data.get(key) : null
  }

  setItem(key, value) {
    this.data.set(key, String(value))
  }

  removeItem(key) {
    this.data.delete(key)
  }
}

const brokenStorage = {
  getItem() {
    throw new Error('storage blocked')
  },
  setItem() {
    throw new Error('storage blocked')
  },
  removeItem() {
    throw new Error('storage blocked')
  },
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

function equal(actual, expected) {
  const got = JSON.stringify(actual)
  const want = JSON.stringify(expected)
  if (got !== want) {
    throw new Error(`got ${got}, expected ${want}`)
  }
}

const passport = {
  id: 'passport',
  questions: [
    { id: 'applicationType' },
    { id: 'age' },
    { id: 'serviceType' },
    { id: 'employment' },
  ],
}

const answers = {
  applicationType: 'fresh',
  age: 'adult',
  serviceType: 'normal',
  employment: 'other',
}

run('Storage key is stable when query order changes', () => {
  const a = buildChecklistStorageKey(passport, answers)
  const b = buildChecklistStorageKey(passport, {
    employment: 'other',
    serviceType: 'normal',
    age: 'adult',
    applicationType: 'fresh',
  })
  equal(a, b)
})

run('Different answers produce different storage keys', () => {
  const a = buildChecklistStorageKey(passport, answers)
  const b = buildChecklistStorageKey(passport, {
    ...answers,
    applicationType: 'renewal',
  })
  if (a === b) throw new Error('keys should differ')
})

run('Different tasks produce different storage keys', () => {
  const a = buildChecklistStorageKey(passport, answers)
  const b = buildChecklistStorageKey({ ...passport, id: 'pan' }, answers)
  if (a === b) throw new Error('keys should differ')
})

run('Extra query params do not change the storage key', () => {
  const a = buildChecklistStorageKey(passport, answers)
  const b = buildChecklistStorageKey(passport, {
    ...answers,
    utm_source: 'whatsapp',
  })
  equal(a, b)
})

run('Checkbox ids round-trip through storage', () => {
  const storage = new MemoryStorage()
  equal(writeCheckedIds(storage, 'key', ['dob', 'identity']), true)
  equal(readCheckedIds(storage, 'key', ['dob', 'identity', 'residence']), {
    ids: ['dob', 'identity'],
    ok: true,
  })
})

run('sanitizeCheckedIds drops duplicates, junk and stale ids', () => {
  equal(sanitizeCheckedIds(['dob', 'dob', 'stale', 2, null], ['dob', 'identity']), [
    'dob',
  ])
  equal(sanitizeCheckedIds(['dob', 'identity']), ['dob', 'identity'])
})

run('Invalid JSON is reported as not ok and returns no ids', () => {
  const storage = new MemoryStorage()
  storage.setItem('key', '{not json')
  equal(readCheckedIds(storage, 'key'), { ids: [], ok: false })
})

run('Non-array JSON is reported as not ok and returns no ids', () => {
  const storage = new MemoryStorage()
  storage.setItem('key', '{"dob":true}')
  equal(readCheckedIds(storage, 'key'), { ids: [], ok: false })
})

run('Read failure is caught', () => {
  equal(readCheckedIds(brokenStorage, 'key'), { ids: [], ok: false })
})

run('Write failure is caught', () => {
  equal(writeCheckedIds(brokenStorage, 'key', ['dob']), false)
})

run('Clear removes the saved key', () => {
  const storage = new MemoryStorage()
  storage.setItem('key', '["dob"]')
  equal(clearCheckedIds(storage, 'key'), true)
  equal(storage.getItem('key'), null)
})

run('Clear failure is caught', () => {
  equal(clearCheckedIds(brokenStorage, 'key'), false)
})

run('Missing storage is handled safely', () => {
  equal(readCheckedIds(null, 'key'), { ids: [], ok: false })
  equal(writeCheckedIds(null, 'key', ['dob']), false)
  equal(clearCheckedIds(null, 'key'), false)
})

if (failures) {
  console.error(`\n${failures} storage test group(s) failed`)
  process.exit(1)
}

console.log('\nAll checklist storage tests passed.')
