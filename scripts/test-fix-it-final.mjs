// Final check: every service with all documents ready, one missing,
// and several problems. Run with: npm run test:fix-it-final
import assert from 'node:assert/strict'
import fixItData from '../src/data/fixItData.json' with { type: 'json' }
import {
  buildRoadmap,
  detectIssues,
  getFixSteps,
  getNextAction,
  getProgress,
} from '../src/utils/fixItLogic.js'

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

const serviceIds = [
  ...new Set(
    (fixItData.documents ?? []).flatMap((doc) =>
      (doc.services ?? []).map((service) => service.id),
    ),
  ),
].sort()

function documentsFor(serviceId) {
  return (fixItData.documents ?? [])
    .filter((doc) => (doc.services ?? []).some((service) => service.id === serviceId))
    .map((doc) => doc.id)
}

run('Final check covers every service', () => {
  assert.equal(serviceIds.length, 11, 'expected all 11 services')
  for (const serviceId of serviceIds) {
    assert.ok(documentsFor(serviceId).length > 0, `${serviceId} has documents`)
  }
})

for (const serviceId of serviceIds) {
  const ids = documentsFor(serviceId)

  run(`${serviceId}: all documents ready`, () => {
    const issues = detectIssues(null, { serviceId, checkedIds: ids })
    const roadmap = buildRoadmap(serviceId, ids, issues)
    const progress = getProgress(roadmap)

    assert.deepEqual(issues, [])
    assert.ok(roadmap.every((item) => item.status === 'done'))
    assert.equal(progress.done, ids.length)
    assert.equal(progress.total, ids.length)
    assert.equal(progress.percent, 100)
    assert.equal(getNextAction(roadmap), null)
  })

  run(`${serviceId}: one missing document`, () => {
    const checkedIds = ids.slice(1)
    const issues = detectIssues(null, { serviceId, checkedIds })
    const roadmap = buildRoadmap(serviceId, checkedIds, issues)
    const progress = getProgress(roadmap)
    const next = getNextAction(roadmap)

    assert.equal(issues.length, 1)
    assert.equal(issues[0].type, 'missing')
    assert.equal(issues[0].severity, 'blocker')
    assert.equal(issues[0].documentId, ids[0])
    assert.match(issues[0].message, /Missing/)
    assert.equal(roadmap.find((item) => item.documentId === ids[0]).status, 'to_get')
    assert.equal(progress.done, ids.length - 1)
    assert.equal(progress.percent, Math.round(((ids.length - 1) / ids.length) * 100))
    assert.ok(next)
    assert.equal(next.documentId, ids[0])
  })

  run(`${serviceId}: several problems on separate documents`, () => {
    const [first, second, third] = ids
    const checkResults = [
      { documentId: first, type: 'mismatch', status: 'mismatch' },
      { documentId: second, type: 'expired', status: 'expired' },
      { documentId: third, type: 'poor_quality', status: 'watch' },
    ]
    const issues = detectIssues(checkResults, { serviceId, checkedIds: ids })
    const roadmap = buildRoadmap(serviceId, ids, issues)
    const progress = getProgress(roadmap)
    const next = getNextAction(roadmap)

    assert.equal(issues.length, 3)
    assert.deepEqual(issues.map((issue) => issue.severity), [
      'blocker',
      'blocker',
      'warning',
    ])
    assert.deepEqual(
      issues.map((issue) => issue.type).sort(),
      ['expired', 'mismatch', 'poor_quality'],
    )
    assert.equal(roadmap.filter((item) => item.status === 'needs_fix').length, 3)
    assert.equal(progress.done, ids.length - 3)
    assert.equal(progress.percent, Math.round(((ids.length - 3) / ids.length) * 100))
    assert.ok(next && next.status === 'needs_fix')

    for (const issue of issues) {
      const fix = getFixSteps(issue)
      assert.ok(fix.title && fix.steps.length > 0)
      assert.ok(fix.officialLink.startsWith('https://'))
    }
  })
}

run('Shared documents appear in every service that needs them', () => {
  const shared = (fixItData.documents ?? []).filter(
    (doc) => (doc.services ?? []).length > 1,
  )
  assert.ok(shared.length >= 5)

  for (const doc of shared) {
    for (const service of doc.services) {
      assert.ok(documentsFor(service.id).includes(doc.id))
    }
  }
})

run('Final check: no service and unknown service stay safe', () => {
  assert.deepEqual(buildRoadmap('', [], []), [])
  assert.deepEqual(buildRoadmap('unknown-service', [], []), [])
  assert.deepEqual(detectIssues(null, null), [])
})

if (failures) {
  console.error(`\n${failures} final check test(s) failed`)
  process.exit(1)
}

console.log('\nAll final check tests passed.')
