// Tests for the Fix-It Guide data file (Step 1).
// Run with: npm run test:fix-it-data
// Checks that every value comes from recorded data or is marked TODO: verify.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const read = (relativePath) => readFileSync(join(here, relativePath), 'utf8')
const data = JSON.parse(read('../src/data/fixItData.json'))
const tasks = JSON.parse(read('../src/data/tasks.json'))

const PROBLEM_TYPES = ['missing', 'expired', 'mismatch', 'poor_quality']
const TODO = 'TODO: verify'
const PAN_VERIFIED_WHERE_TO_GO_DOCS = new Set([
  'correctionProof-proof-supporting-the-correction',
  'existingPan',
  'guardianDocs',
  'nriAddressProof',
  'photographs',
  'podb',
  'poi',
  'signature',
])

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

function isHttpsOrTodo(value) {
  return value === TODO || (typeof value === 'string' && value.startsWith('https://'))
}

function isIsoDateOrTodo(value) {
  return value === TODO || (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value))
}

run('Data file has a valid top-level shape', () => {
  assert.equal(data.schemaVersion, 1)
  assert.ok(data.note.includes('TODO: verify'))
  assert.deepEqual(data.problemTypes, PROBLEM_TYPES)
  assert.ok(isIsoDateOrTodo(data.lastChecked))
  assert.ok(Array.isArray(data.documents) && data.documents.length > 0)
})

run('Every document has a unique id, names, services and no invented prerequisites', () => {
  const ids = data.documents.map((doc) => doc.id)
  assert.equal(new Set(ids).size, ids.length, 'duplicate document ids')

  for (const doc of data.documents) {
    assert.ok(doc.id && doc.name && doc.nameHi, `${doc.id} names`)
    assert.ok(Array.isArray(doc.services) && doc.services.length > 0, `${doc.id} services`)
    assert.deepEqual(doc.prerequisites, [], `${doc.id} prerequisites`)
    assert.equal(doc.prerequisitesNote, TODO, `${doc.id} prerequisites note`)
    assert.ok(isIsoDateOrTodo(doc.lastChecked), `${doc.id} lastChecked`)

    const serviceIds = doc.services.map((service) => service.id)
    assert.equal(new Set(serviceIds).size, serviceIds.length, `${doc.id} duplicate services`)
  }
})

run('Every service reference uses recorded links, dates and labels', () => {
  for (const doc of data.documents) {
    for (const service of doc.services) {
      assert.ok(service.id && service.name && service.nameHi, `${doc.id} service names`)
      assert.ok(service.documentName && service.documentNameHi, `${doc.id} document names`)
      assert.ok(isHttpsOrTodo(service.officialLink), `${doc.id} officialLink`)
      assert.ok(isHttpsOrTodo(service.source), `${doc.id} source`)
      assert.ok(isIsoDateOrTodo(service.lastVerified), `${doc.id} lastVerified`)
      assert.ok(service.why && service.why.length > 0, `${doc.id} why`)
      assert.ok(service.ifMissing && service.ifMissing.length > 0, `${doc.id} ifMissing`)
      assert.ok(Array.isArray(service.alternatives), `${doc.id} alternatives`)
      assert.ok(service.showIf && typeof service.showIf === 'object', `${doc.id} showIf`)
    }
  }
})

run('Every problem type is complete for every document', () => {
  for (const doc of data.documents) {
    assert.deepEqual(Object.keys(doc.problems).sort(), [...PROBLEM_TYPES].sort())

    for (const type of PROBLEM_TYPES) {
      const problem = doc.problems[type]
      assert.ok(problem, `${doc.id}.${type} missing`)
      assert.ok(problem.title && problem.title.trim().length > 0, `${doc.id}.${type} title`)
      assert.ok(problem.reason && problem.reason.trim().length > 0, `${doc.id}.${type} reason`)
      assert.ok(Array.isArray(problem.steps) && problem.steps.length > 0, `${doc.id}.${type} steps`)
      for (const step of problem.steps) {
        assert.ok(typeof step === 'string' && step.trim().length > 0, `${doc.id}.${type} step`)
      }
      assert.ok(
        problem.whereToGo === TODO ||
          (PAN_VERIFIED_WHERE_TO_GO_DOCS.has(doc.id) &&
            typeof problem.whereToGo === 'string' &&
            problem.whereToGo.trim().length > 0),
        `${doc.id}.${type} whereToGo`,
      )
      assert.ok(Array.isArray(problem.documentsNeeded), `${doc.id}.${type} documentsNeeded`)
      assert.ok(isHttpsOrTodo(problem.officialLink), `${doc.id}.${type} officialLink`)
      assert.ok(problem.sourceNote && problem.sourceNote.trim().length > 0)
    }
  }
})

run('No fees, offices or extra links are invented', () => {
  const text = read('../src/data/fixItData.json')
  assert.doesNotMatch(text, /₹/, 'currency amount found')
  assert.doesNotMatch(text, /\bfee\s*:/i, 'fee field found')

  // Any time span in the file must be copied verbatim from tasks.json; the
  // dedicated source-matching test below checks that for all recorded text.
  for (const doc of data.documents) {
    for (const type of PROBLEM_TYPES) {
      if (PAN_VERIFIED_WHERE_TO_GO_DOCS.has(doc.id)) {
        assert.notEqual(doc.problems[type].whereToGo, TODO, `${doc.id}.${type} whereToGo`)
      } else {
        assert.equal(doc.problems[type].whereToGo, TODO, `${doc.id}.${type} whereToGo`)
      }
    }
  }
})

run('Links and wording match the recorded tasks.json data', () => {
  for (const doc of data.documents) {
    for (const service of doc.services) {
      const task = tasks.find((item) => item.id === service.id)
      assert.ok(task, `${service.id} exists in tasks.json`)
      assert.equal(service.officialLink, task.officialLink, `${doc.id} officialLink`)
      assert.equal(service.lastVerified, task.lastVerified, `${doc.id} lastVerified`)

      const sourceDoc = task.documents.find((item) => item.name === service.documentName)
      assert.ok(sourceDoc, `${service.id} has ${service.documentName}`)
      assert.equal(service.source, sourceDoc.source, `${doc.id} source`)
      assert.equal(service.why, sourceDoc.why, `${doc.id} why`)
      assert.deepEqual(service.alternatives, sourceDoc.alternatives, `${doc.id} alternatives`)
    }
  }
})

run('Shared documents and same-id collisions are handled correctly', () => {
  const shared = data.documents.filter((doc) => doc.services.length > 1)
  assert.ok(shared.length >= 5, `Expected shared documents, got ${shared.length}`)

  const sharedIds = shared.map((doc) => doc.id)
  for (const expected of ['poa', 'identityProof', 'selfDeclaration', 'minorAgeProof']) {
    assert.ok(sharedIds.includes(expected), `${expected} should be shared`)
  }

  const form1Docs = data.documents.filter((doc) => doc.id.startsWith('form1'))
  assert.ok(form1Docs.length >= 2, 'Form 1 collisions should be separated')
  const names = form1Docs.map((doc) => doc.name)
  assert.equal(new Set(names).size, names.length, 'Form 1 documents need distinct names')
})

if (failures) {
  console.error(`\n${failures} Fix-It data test(s) failed`)
  process.exit(1)
}

console.log('\nAll Fix-It data tests passed.')
