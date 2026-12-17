// Tests for the language layer. Run with: npm run test:i18n
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import {
  UI_STRINGS,
  formatDate,
  localizeField,
  translate,
} from '../src/i18n/translations.js'
import {
  LANGUAGE_STORAGE_KEY,
  normalizeLanguage,
  readLanguage,
  writeLanguage,
} from '../src/i18n/languageStorage.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)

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

run('English and Hindi dictionaries have the same keys', () => {
  const english = Object.keys(UI_STRINGS.en).sort()
  const hindi = Object.keys(UI_STRINGS.hi).sort()
  assert.deepEqual(hindi, english)
})

run('Every UI string is non-empty', () => {
  for (const language of ['en', 'hi']) {
    for (const [key, value] of Object.entries(UI_STRINGS[language])) {
      assert.equal(
        typeof value === 'string' && value.trim().length > 0,
        true,
        `${language}.${key} is empty`,
      )
    }
  }
})

run('Hindi strings are present, not copied English', () => {
  assert.equal(translate('hi', 'common.home'), 'होम')
  assert.equal(translate('hi', 'checklist.title'), 'आपकी दस्तावेज़ चेकलिस्ट')
  assert.notEqual(
    translate('hi', 'home.title'),
    translate('en', 'home.title'),
  )
})

run('Placeholders are filled in both languages', () => {
  assert.equal(
    translate('en', 'checklist.documentsTicked', {
      checked: 2,
      total: 5,
    }),
    '2 of 5 documents ticked',
  )
  assert.equal(
    translate('hi', 'checklist.documentsTicked', {
      checked: 2,
      total: 5,
    }),
    '5 में से 2 दस्तावेज़ टिक किए गए',
  )
})

run('Unknown language falls back to English', () => {
  assert.equal(
    translate('fr', 'checklist.share'),
    'Share checklist',
  )
})

run('Missing keys are returned so gaps are visible', () => {
  assert.equal(translate('hi', 'missing.key'), 'missing.key')
})

run('Task data has Hindi for names, questions, options and documents', () => {
  for (const task of tasks) {
    assert.equal(typeof task.nameHi, 'string', `${task.id} nameHi`)
    assert.ok(task.nameHi.trim().length > 0, `${task.id} nameHi blank`)

    for (const question of task.questions) {
      assert.ok(question.labelHi, `${task.id}.${question.id} labelHi`)
      for (const option of question.options) {
        assert.ok(
          option.labelHi,
          `${task.id}.${question.id}.${option.value} labelHi`,
        )
      }
    }

    for (const document of task.documents) {
      assert.ok(document.nameHi, `${task.id}.${document.id} nameHi`)
    }
  }
})

run('localizeField returns Hindi and falls back to English', () => {
  const task = tasks[0]
  assert.equal(localizeField(task, 'name', 'hi'), task.nameHi)
  assert.equal(localizeField(task, 'name', 'en'), task.name)
  assert.equal(localizeField({ name: 'English only' }, 'name', 'hi'), 'English only')
  assert.equal(localizeField({ name: 'English', nameHi: '   ' }, 'name', 'hi'), 'English')
  assert.equal(localizeField(null, 'name', 'hi'), '')
})

run('Language storage normalizes unsupported values', () => {
  assert.equal(normalizeLanguage('hi'), 'hi')
  assert.equal(normalizeLanguage('en'), 'en')
  assert.equal(normalizeLanguage('fr'), 'en')
  assert.equal(normalizeLanguage(null), 'en')
})

run('Language preference can be written and read back', () => {
  const storage = createStorage()
  assert.equal(readLanguage(storage), 'en')
  assert.equal(writeLanguage(storage, 'hi'), true)
  assert.equal(storage.getItem(LANGUAGE_STORAGE_KEY), 'hi')
  assert.equal(readLanguage(storage), 'hi')
})

run('Broken storage is handled without throwing', () => {
  const broken = {
    getItem() {
      throw new Error('blocked')
    },
    setItem() {
      throw new Error('blocked')
    },
  }
  assert.equal(readLanguage(broken), 'en')
  assert.equal(writeLanguage(broken, 'hi'), false)
  assert.equal(writeLanguage(null, 'hi'), false)
})

run('Dates fall back to the raw value when invalid', () => {
  assert.equal(formatDate('not-a-date', 'hi'), 'not-a-date')
  assert.equal(formatDate(null, 'hi'), null)
})

if (failures) {
  console.error(`\n${failures} language test(s) failed`)
  process.exit(1)
}

console.log('\nAll language tests passed.')
