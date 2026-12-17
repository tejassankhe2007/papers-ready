// Tests for the Fix-It Guide data (Feature 4).
// Run with: npm run test:fix-guide-data
// Uses only the recorded official data. No invented rules or tips.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = fileURLToPath(new URL('.', import.meta.url))
const repo = join(here, '..')
const fixGuide = JSON.parse(
  readFileSync(join(repo, 'src/data/fixGuide.json'), 'utf8'),
)
const photoSpecs = JSON.parse(
  readFileSync(join(repo, 'src/data/photoSpecs.json'), 'utf8'),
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

function isHttps(value) {
  return typeof value === 'string' && value.startsWith('https://')
}

function isIsoDate(value) {
  return (
    typeof value === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    !Number.isNaN(Date.parse(value))
  )
}

function expectedCounts() {
  return { pan: { docs: 5, unverified: 1 }, 'voter-id': { docs: 7, unverified: 1 } }
}

run('Fix-It Guide data has a valid top-level shape and privacy note', () => {
  assert.equal(fixGuide.schemaVersion, 1)
  assert.ok(isIsoDate(fixGuide.lastChecked))
  assert.match(fixGuide.note, /official sources/i)
  assert.match(fixGuide.note, /Not verified/)
  assert.ok(fixGuide.services && typeof fixGuide.services === 'object')
})

run('Both supported services have complete names and dates', () => {
  assert.deepEqual(Object.keys(fixGuide.services).sort(), ['pan', 'voter-id'])

  for (const [id, service] of Object.entries(fixGuide.services)) {
    assert.equal(service.id, id)
    assert.ok(service.name && service.nameHi, `${id} names`)
    assert.equal(service.verified, true)
    assert.ok(isIsoDate(service.lastChecked), `${id} lastChecked`)
    assert.ok(Array.isArray(service.documents) && service.documents.length > 0)
    assert.ok(Array.isArray(service.unverified))
  }
})

run('Every verified fix-it step has an official source and checked date', () => {
  for (const [serviceId, service] of Object.entries(fixGuide.services)) {
    for (const doc of service.documents) {
      assert.ok(doc.id && doc.name && doc.nameHi, `${serviceId}.${doc.id} names`)
      assert.equal(doc.verified, true, `${serviceId}.${doc.id} verified`)
      assert.equal(doc.status, 'Official rule', `${serviceId}.${doc.id} status`)
      assert.ok(isHttps(doc.source), `${serviceId}.${doc.id} source`)
      assert.ok(isIsoDate(doc.checkedOn), `${serviceId}.${doc.id} checkedOn`)
      assert.ok(doc.rule && doc.rule.trim().length > 0, `${serviceId}.${doc.id} rule`)
      assert.ok(doc.fixStep && doc.fixStep.trim().length > 0, `${serviceId}.${doc.id} step`)
      assert.ok(
        doc.fixStepHi && doc.fixStepHi.trim().length > 0,
        `${serviceId}.${doc.id} Hindi step`,
      )
      assert.equal(doc.affectsOverall, true, `${serviceId}.${doc.id} affectsOverall`)
      assert.equal('note' in doc, false, `${serviceId}.${doc.id} must not be a note`)
    }
  }
})

run('Unverified fix-it items are marked Not verified with no source', () => {
  for (const [serviceId, service] of Object.entries(fixGuide.services)) {
    for (const item of service.unverified) {
      assert.ok(item.id && item.label && item.labelHi, `${serviceId}.${item.id} names`)
      assert.equal(item.verified, false, `${serviceId}.${item.id} verified`)
      assert.equal(item.status, 'Not verified', `${serviceId}.${item.id} status`)
      assert.equal(item.source, null, `${serviceId}.${item.id} source`)
      assert.ok(isIsoDate(item.checkedOn), `${serviceId}.${item.id} checkedOn`)
      assert.ok(item.note && item.note.trim().length > 0, `${serviceId}.${item.id} note`)
    }
  }
})

run('Document ids are unique and expected counts are present', () => {
  const counts = expectedCounts()

  for (const [serviceId, service] of Object.entries(fixGuide.services)) {
    const ids = service.documents.map((doc) => doc.id)
    assert.equal(new Set(ids).size, ids.length, `${serviceId} duplicate document ids`)
    assert.equal(ids.length, counts[serviceId].docs)
    assert.equal(service.unverified.length, counts[serviceId].unverified)
  }

  assert.deepEqual(
    fixGuide.services.pan.documents.map((doc) => doc.id),
    ['size', 'photoType', 'background', 'copies', 'stapling'],
  )
  assert.deepEqual(
    fixGuide.services['voter-id'].documents.map((doc) => doc.id),
    ['size', 'photoType', 'background', 'view', 'eyes', 'faceEdges', 'attach'],
  )
  assert.deepEqual(
    fixGuide.services.pan.unverified.map((item) => item.id),
    ['appearanceRules'],
  )
  assert.deepEqual(
    fixGuide.services['voter-id'].unverified.map((item) => item.id),
    ['onlineUploadLimits'],
  )
})

run('Fix-it rules match the wording already verified in photoSpecs.json', () => {
  for (const [serviceId, service] of Object.entries(fixGuide.services)) {
    const photoDoc = photoSpecs.documents[serviceId]
    assert.ok(photoDoc, `${serviceId} exists in photoSpecs`)

    for (const doc of service.documents) {
      const sourceSpec = photoDoc.specs.find((spec) => spec.id === doc.id)
      assert.ok(sourceSpec, `${serviceId}.${doc.id} has a source spec`)
      assert.equal(
        doc.rule,
        sourceSpec.value,
        `${serviceId}.${doc.id} rule differs from the verified wording`,
      )
      assert.equal(
        doc.source,
        sourceSpec.source,
        `${serviceId}.${doc.id} source differs from the verified source`,
      )
      assert.equal(
        doc.checkedOn,
        sourceSpec.checkedOn,
        `${serviceId}.${doc.id} date differs from the verified date`,
      )
    }

    for (const item of service.unverified) {
      const sourceItem = photoDoc.unverified.find((entry) => entry.id === item.id)
      assert.ok(sourceItem, `${serviceId}.${item.id} has a source entry`)
      assert.equal(sourceItem.verified, false)
      assert.equal(item.affectsOverall, sourceItem.affectsOverall === true)
    }
  }
})

if (failures) {
  console.error(`\n${failures} fix-guide data test(s) failed`)
  process.exit(1)
}

console.log('\nAll Fix-It Guide data tests passed.')
