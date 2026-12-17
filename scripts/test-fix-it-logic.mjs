// Tests for the Fix-It Guide logic functions (Step 2).
// Run with: npm run test:fix-it-logic
import assert from 'node:assert/strict'
import fixItData from '../src/data/fixItData.json' with { type: 'json' }
import {
  BLOCKER,
  WARNING,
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

const panIds = fixItData.documents
  .filter((doc) => doc.services.some((service) => service.id === 'pan'))
  .map((doc) => doc.id)

function withPrerequisites(map, callback) {
  const original = new Map(
    fixItData.documents.map((doc) => [doc.id, [...(doc.prerequisites ?? [])]]),
  )
  try {
    for (const [id, prerequisites] of Object.entries(map)) {
      const doc = fixItData.documents.find((item) => item.id === id)
      if (doc) doc.prerequisites = prerequisites
    }
    callback()
  } finally {
    for (const doc of fixItData.documents) {
      doc.prerequisites = original.get(doc.id) ?? []
    }
  }
}

// --- detectIssues ----------------------------------------------------------

run('detectIssues reports unchecked documents as blocker issues', () => {
  const issues = detectIssues(null, { serviceId: 'pan', checkedIds: [] })

  assert.ok(issues.length > 0)
  for (const issue of issues) {
    assert.equal(issue.type, 'missing')
    assert.equal(issue.severity, BLOCKER)
    assert.ok(panIds.includes(issue.documentId))
    assert.ok(issue.id && issue.message.length > 0)
  }
  assert.deepEqual(
    issues.map((issue) => issue.severity),
    [...issues].sort((a, b) => (a.severity === BLOCKER ? 0 : 1) - (b.severity === BLOCKER ? 0 : 1)).map((issue) => issue.severity),
  )
})

run('detectIssues returns no issues when everything is present and checks pass', () => {
  const issues = detectIssues(null, { serviceId: 'pan', checkedIds: panIds })
  assert.deepEqual(issues, [])
})

run('detectIssues reads built-in photo results and maps them to the photo document', () => {
  const issues = detectIssues(
    {
      photoResult: {
        docId: 'pan',
        overall: 'issue',
        checks: [{ id: 'shape', status: 'mismatch' }],
      },
    },
    { serviceId: 'pan', checkedIds: panIds },
  )

  assert.equal(issues.length, 1)
  assert.equal(issues[0].documentId, 'photographs')
  assert.equal(issues[0].type, 'poor_quality')
  assert.equal(issues[0].severity, BLOCKER)
})

run('detectIssues treats watch results as warnings and ignores matches', () => {
  const issues = detectIssues(
    {
      photoResult: {
        docId: 'pan',
        overall: 'review',
        checks: [
          { id: 'format', status: 'match' },
          { id: 'dpi', status: 'watch' },
        ],
      },
      detailsResult: {
        fields: [{ field: 'dob', status: 'watch', reasons: ['Ambiguous date'] }],
      },
    },
    { serviceId: 'pan', checkedIds: panIds },
  )

  assert.equal(issues.length, 2)
  assert.ok(issues.every((issue) => issue.severity === WARNING))
  const photo = issues.find((issue) => issue.documentId === 'photographs')
  const details = issues.find((issue) => issue.documentId === 'podb')
  assert.equal(photo.type, 'poor_quality')
  assert.equal(details.type, 'mismatch')
  assert.match(details.message, /Ambiguous date/)
})

run('detectIssues skips unknown types and gives many issues on one document unique ids', () => {
  const issues = detectIssues(
    [
      { documentId: 'poi', type: 'unknown', status: 'mismatch' },
      { documentId: 'poi', type: 'expired', status: 'expired' },
      { documentId: 'poi', type: 'mismatch', status: 'mismatch' },
    ],
    { serviceId: 'pan', checkedIds: panIds },
  )

  assert.equal(issues.length, 2)
  assert.equal(new Set(issues.map((issue) => issue.id)).size, 2)
  assert.ok(issues.every((issue) => issue.documentId === 'poi'))
  assert.ok(issues.every((issue) => issue.severity === BLOCKER))
})

run('detectIssues honours explicit severity and array checklists', () => {
  const issues = detectIssues(
    [{ documentId: 'poi', type: 'mismatch', status: 'mismatch', severity: WARNING }],
    [
      { id: 'poi', checked: true },
      { id: 'poa', checked: false },
    ],
  )

  const mismatch = issues.find((issue) => issue.type === 'mismatch')
  const missing = issues.find((issue) => issue.type === 'missing')
  assert.equal(mismatch.severity, WARNING)
  assert.equal(missing.documentId, 'poa')
  assert.equal(missing.severity, BLOCKER)
  assert.ok(issues.indexOf(missing) < issues.indexOf(mismatch), 'blockers come first')
})

run('detectIssues handles a shared document across services', () => {
  const issues = detectIssues(null, {
    serviceId: 'aadhaar-update',
    checkedIds: [],
  })

  assert.ok(issues.some((issue) => issue.documentId === 'poa'))
  assert.ok(!issues.some((issue) => issue.documentId === 'podb'))
})

run('detectIssues handles empty and malformed input safely', () => {
  assert.deepEqual(detectIssues(null, null), [])
  assert.deepEqual(detectIssues([], { serviceId: '', checkedIds: [] }), [])
  assert.deepEqual(detectIssues(null, { serviceId: 'unknown-service' }), [])
})

// --- getFixSteps -----------------------------------------------------------

run('getFixSteps returns recorded fix details for a known issue', () => {
  const steps = getFixSteps({ documentId: 'poi', type: 'missing' })

  assert.ok(steps.title.includes('Missing'))
  assert.ok(steps.reason.length > 0)
  assert.ok(Array.isArray(steps.steps) && steps.steps.length > 0)
  assert.ok(steps.officialLink.startsWith('https://'))
  assert.ok(steps.whereToGo.length > 0 && steps.whereToGo !== 'TODO: verify')
})

run('getFixSteps returns a safe message for unknown issues and never mutates data', () => {
  const before = JSON.stringify(fixItData)

  const unknownType = getFixSteps({ documentId: 'poi', type: 'unknown' })
  const unknownDoc = getFixSteps({ documentId: 'no-such-doc', type: 'missing' })
  const noIssue = getFixSteps(null)

  for (const steps of [unknownType, unknownDoc, noIssue]) {
    assert.equal(steps.title, 'Verify with the issuing office')
    assert.deepEqual(steps.steps, ['Verify with the issuing office.'])
    assert.equal(steps.officialLink, 'TODO: verify')
  }
  assert.equal(JSON.stringify(fixItData), before)
})

// --- buildRoadmap ----------------------------------------------------------

run('buildRoadmap orders all service documents and marks unchecked ones to_get', () => {
  const roadmap = buildRoadmap('pan', [], [])

  assert.equal(roadmap.length, panIds.length)
  assert.deepEqual(roadmap.map((item) => item.documentId), [...panIds].sort())
  assert.ok(roadmap.every((item) => item.status === 'to_get'))
  assert.ok(roadmap.every((item) => Array.isArray(item.blockedBy) && item.blockedBy.length === 0))
  assert.deepEqual(roadmap.map((item) => item.order), roadmap.map((_, index) => index + 1))
})

run('buildRoadmap marks owned documents done and issue documents needs_fix', () => {
  const roadmap = buildRoadmap('pan', panIds, [
    { documentId: 'poi', type: 'mismatch', status: 'mismatch' },
  ])

  assert.equal(roadmap.find((item) => item.documentId === 'poi').status, 'needs_fix')
  assert.ok(
    roadmap.filter((item) => item.documentId !== 'poi').every((item) => item.status === 'done'),
  )
})

run('buildRoadmap puts prerequisites first and blocks dependent documents', () => {
  withPrerequisites({ poi: ['poa'] }, () => {
    const roadmap = buildRoadmap('pan', ['poi'], [])
    const poi = roadmap.find((item) => item.documentId === 'poi')
    const poa = roadmap.find((item) => item.documentId === 'poa')

    assert.ok(poa.order < poi.order, 'prerequisite comes first')
    assert.equal(poa.status, 'to_get')
    assert.equal(poi.status, 'blocked')
    assert.deepEqual(poi.blockedBy, ['poa'])
  })
})

run('buildRoadmap survives circular prerequisites without looping', () => {
  withPrerequisites({ poi: ['poa'], poa: ['poi'] }, () => {
    const roadmap = buildRoadmap('pan', [], [])
    const poi = roadmap.find((item) => item.documentId === 'poi')
    const poa = roadmap.find((item) => item.documentId === 'poa')

    assert.equal(roadmap.length, panIds.length)
    assert.equal(poi.status, 'blocked')
    assert.equal(poa.status, 'blocked')
    assert.deepEqual(poi.blockedBy, ['poa'])
    assert.deepEqual(poa.blockedBy, ['poi'])
  })
})

run('buildRoadmap handles no service, unknown service and no documents', () => {
  assert.deepEqual(buildRoadmap('', [], []), [])
  assert.deepEqual(buildRoadmap('unknown-service', [], []), [])
  assert.deepEqual(buildRoadmap('pan', { checkedIds: [] }, null).length, panIds.length)
})

run('buildRoadmap resets when the service changes midway', () => {
  withPrerequisites({}, () => {
    const panRoadmap = buildRoadmap('pan', ['poi'], [])
    const voterRoadmap = buildRoadmap('voter-id', ['poi'], [])

    assert.ok(panRoadmap.some((item) => item.documentId === 'poi'))
    assert.ok(!voterRoadmap.some((item) => item.documentId === 'poi'))
    assert.ok(voterRoadmap.some((item) => item.documentId === 'form6Declaration'))
  })
})

run('buildRoadmap accepts a userDocuments object', () => {
  const roadmap = buildRoadmap('pan', { checkedIds: ['poi'] }, [])
  assert.equal(roadmap.find((item) => item.documentId === 'poi').status, 'done')
})

// --- getNextAction / getProgress ------------------------------------------

run('getNextAction returns the first unblocked needs_fix or to_get item', () => {
  withPrerequisites({ poi: ['poa'] }, () => {
    const roadmap = buildRoadmap('pan', ['poi'], [])
    const next = getNextAction(roadmap)

    assert.ok(next)
    assert.notEqual(next.status, 'blocked')
    assert.ok(next.status === 'needs_fix' || next.status === 'to_get')
    assert.notEqual(next.documentId, 'poi', 'blocked document must not be the next action')
  })
})

run('getNextAction returns null when nothing can be done', () => {
  assert.equal(getNextAction([]), null)
  assert.equal(getNextAction(buildRoadmap('pan', panIds, [])), null)

  const allBlocked = [
    { documentId: 'poi', order: 1, status: 'blocked', blockedBy: ['poa'] },
    { documentId: 'poa', order: 2, status: 'blocked', blockedBy: ['poi'] },
  ]
  assert.equal(getNextAction(allBlocked), null)
})

run('getProgress counts done items and never divides by zero', () => {
  assert.deepEqual(getProgress([]), { done: 0, total: 0, percent: 0 })

  const roadmap = buildRoadmap('pan', panIds.slice(0, 2), [])
  const progress = getProgress(roadmap)
  assert.equal(progress.done, 2)
  assert.equal(progress.total, panIds.length)
  assert.equal(
    progress.percent,
    Math.round((2 / panIds.length) * 100),
  )

  assert.deepEqual(
    getProgress([
      { status: 'done' },
      { status: 'to_get' },
      { status: 'blocked' },
    ]),
    { done: 1, total: 3, percent: 33 },
  )
})

if (failures) {
  console.error(`\n${failures} Fix-It logic test(s) failed`)
  process.exit(1)
}

console.log('\nAll Fix-It logic tests passed.')
