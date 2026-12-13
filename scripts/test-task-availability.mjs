// Tests for task availability. Run with: npm run test:availability
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import {
  getTaskData,
  isTaskAvailable,
  isTaskComplete,
  validateTask,
} from '../src/data/taskAvailability.js'

const here = dirname(fileURLToPath(import.meta.url))
const tasks = JSON.parse(
  readFileSync(join(here, '../src/data/tasks.json'), 'utf8'),
)
const catalogSource = readFileSync(
  join(here, '../src/data/taskCatalog.js'),
  'utf8',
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

function validTask(overrides = {}) {
  return {
    id: 'sample',
    name: 'Sample',
    nameHi: 'नमूना',
    officialLink: 'https://example.gov.in',
    lastVerified: '2026-12-12',
    questions: [
      {
        id: 'kind',
        label: 'Which kind?',
        options: [
          { value: 'one', label: 'One' },
          { value: 'two', label: 'Two' },
        ],
      },
      {
        id: 'mode',
        label: 'Which mode?',
        options: [
          { value: 'online', label: 'Online' },
          { value: 'office', label: 'Office' },
        ],
      },
      {
        id: 'age',
        label: 'Age group?',
        options: [
          { value: 'adult', label: 'Adult' },
          { value: 'minor', label: 'Minor' },
        ],
      },
    ],
    documents: [
      {
        id: 'always',
        name: 'Always',
        why: 'Always needed',
        showIf: {},
      },
      {
        id: 'conditional',
        name: 'Conditional',
        why: 'Only for one',
        showIf: { kind: 'one' },
      },
    ],
    sources: [{ label: 'Source', url: 'https://example.gov.in', checked: '2026-12-12' }],
    rejectionTips: [{ title: 'Tip', fix: 'Fix', source: 'https://example.gov.in' }],
    ...overrides,
  }
}

run('Every task in tasks.json is complete', () => {
  for (const task of tasks) {
    const result = validateTask(task)
    assert.equal(
      result.isComplete,
      true,
      `${task.id}: ${result.problems.join('; ')}`,
    )
  }
})

run('Every complete task is available by id', () => {
  for (const task of tasks) {
    assert.equal(isTaskAvailable(task.id), true, task.id)
    assert.equal(getTaskData(task.id)?.name, task.name)
  }
})

run('Unknown ids are not available', () => {
  assert.equal(getTaskData('not-a-service'), null)
  assert.equal(isTaskAvailable('not-a-service'), false)
  assert.equal(isTaskAvailable(''), false)
  assert.equal(isTaskAvailable(null), false)
})

run('The catalogue keeps every service with a Hindi description', () => {
  const ids = [...catalogSource.matchAll(/^\s{4}id: '([a-z0-9-]+)',$/gm)].map(
    (match) => match[1],
  )
  assert.equal(ids.length, 11, `expected 11 catalogue entries, found ${ids.length}`)
  for (const id of ids) {
    const block = catalogSource.split(`id: '${id}'`)[1] ?? ''
    assert.match(
      block.slice(0, 400),
      /descriptionHi: '/,
      `${id} has no descriptionHi`,
    )
  }
})

run('A valid sample task passes', () => {
  assert.equal(isTaskComplete(validTask()), true)
})

run('Missing id fails', () => {
  assert.equal(isTaskComplete(validTask({ id: '' })), false)
  assert.equal(isTaskComplete(validTask({ id: 'Not A Slug' })), false)
})

run('Missing name fails', () => {
  assert.equal(isTaskComplete(validTask({ name: '  ' })), false)
})

run('Too few questions fail', () => {
  const task = validTask()
  assert.equal(isTaskComplete({ ...task, questions: task.questions.slice(0, 2) }), false)
})

run('A question with one option fails', () => {
  const task = validTask()
  task.questions[0] = { ...task.questions[0], options: [{ value: 'one', label: 'One' }] }
  assert.equal(isTaskComplete(task), false)
})

run('Duplicate option values fail', () => {
  const task = validTask()
  task.questions[0] = {
    ...task.questions[0],
    options: [
      { value: 'one', label: 'One' },
      { value: 'one', label: 'Also one' },
    ],
  }
  assert.equal(isTaskComplete(task), false)
})

run('No documents fails', () => {
  assert.equal(isTaskComplete(validTask({ documents: [] })), false)
})

run('A document without a why line fails', () => {
  const task = validTask()
  task.documents[0] = { ...task.documents[0], why: '' }
  assert.equal(isTaskComplete(task), false)
})

run('A showIf pointing at an unknown question fails', () => {
  const task = validTask()
  task.documents[1] = { ...task.documents[1], showIf: { nope: 'one' } }
  const result = validateTask(task)
  assert.equal(result.isComplete, false)
  assert.match(result.problems.join(' '), /unknown question nope/)
})

run('A showIf accepting a value that is not an option fails', () => {
  const task = validTask()
  task.documents[1] = { ...task.documents[1], showIf: { kind: 'three' } }
  const result = validateTask(task)
  assert.equal(result.isComplete, false)
  assert.match(result.problems.join(' '), /kind=three/)
})

run('showIf arrays of real options pass', () => {
  const task = validTask()
  task.documents[1] = { ...task.documents[1], showIf: { kind: ['one', 'two'] } }
  assert.equal(isTaskComplete(task), true)
})

run('A document without showIf fails', () => {
  const task = validTask()
  delete task.documents[0].showIf
  assert.equal(isTaskComplete(task), false)
})

run('Missing sources or tips fail', () => {
  assert.equal(isTaskComplete(validTask({ sources: [] })), false)
  assert.equal(isTaskComplete(validTask({ rejectionTips: [] })), false)
})

run('A non-https official link fails', () => {
  assert.equal(
    isTaskComplete(validTask({ officialLink: 'http://example.gov.in' })),
    false,
  )
})

run('An invalid lastVerified date fails', () => {
  assert.equal(isTaskComplete(validTask({ lastVerified: '12-12-2026' })), false)
})

run('Bad input does not throw', () => {
  assert.equal(isTaskComplete(null), false)
  assert.equal(isTaskComplete(undefined), false)
  assert.equal(isTaskComplete('passport'), false)
  assert.deepEqual(validateTask(null).problems.length > 0, true)
})

if (failures) {
  console.error(`\n${failures} availability test(s) failed`)
  process.exit(1)
}

console.log('\nAll task availability tests passed.')
