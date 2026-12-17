// Pure helpers for the Fix-It Guide with Document Roadmap.
// All data comes from fixItData.json. Nothing is uploaded, stored or fetched.
import fixItData from '../data/fixItData.json' with { type: 'json' }

export const ISSUE_TYPES = ['missing', 'expired', 'mismatch', 'poor_quality']
export const BLOCKER = 'blocker'
export const WARNING = 'warning'

const UNKNOWN_STEP = 'Verify with the issuing office'
const UNKNOWN_MESSAGE = 'TODO: verify'

// These ids come from the existing checklist document ids in tasks.json.
// They are used only when a built-in check result has no explicit documentId.
const DETAILS_DOCUMENTS = {
  name: {
    passport: 'identity',
    pan: 'poi',
    'voter-id': 'identity',
    'driving-licence': 'ageAddressProof',
    'aadhaar-update': 'poiName',
    'income-certificate': 'identityProof',
    'ration-card': 'identityProof',
    'domicile-certificate': 'identityProof',
    'bank-account': 'identityAddress',
    'caste-certificate': 'identity',
    scholarship: 'aadhaar',
  },
  dob: {
    passport: 'dob',
    pan: 'podb',
    'voter-id': 'ageProof',
    'driving-licence': 'ageAddressProof',
    'aadhaar-update': 'dobProof',
    'income-certificate': 'minorAgeProof',
    'ration-card': 'childBirthCertificate',
    'domicile-certificate': 'minorAgeProof',
    'bank-account': 'minorGuardian',
    'caste-certificate': 'identity',
    scholarship: 'marksheet',
  },
  address: {
    passport: 'residence',
    pan: 'poa',
    'voter-id': 'addressProof',
    'driving-licence': 'ageAddressProof',
    'aadhaar-update': 'poa',
    'income-certificate': 'addressProof',
    'ration-card': 'newCardAddressProof',
    'domicile-certificate': 'addressProof',
    'bank-account': 'identityAddress',
    'caste-certificate': 'address',
    scholarship: 'domicile',
  },
}

const PHOTO_DOCUMENTS = {
  pan: 'photographs',
  'voter-id': 'photo',
}

function asArray(value) {
  if (Array.isArray(value)) return value
  if (value && typeof value === 'object') return [value]
  return []
}

function serviceDocuments(serviceId) {
  if (!serviceId) return []
  const documents = Array.isArray(fixItData.documents) ? fixItData.documents : []
  return documents.filter((doc) =>
    (doc.services ?? []).some((service) => service.id === serviceId),
  )
}

function findDocument(documentId) {
  if (!documentId) return null
  const documents = Array.isArray(fixItData.documents) ? fixItData.documents : []
  return documents.find((doc) => doc.id === documentId) ?? null
}

function problemFor(documentId, type) {
  const doc = findDocument(documentId)
  if (!doc || !ISSUE_TYPES.includes(type)) return null
  return doc.problems?.[type] ?? null
}

function readChecklist(checklist) {
  if (!checklist) return { serviceId: '', requiredIds: [], checkedIds: [] }

  if (Array.isArray(checklist)) {
    const items = checklist
    const objects = items.filter((item) => item && typeof item === 'object')
    const strings = items.filter((item) => typeof item === 'string')
    const requiredIds = objects.length
      ? objects.map((item) => item.id ?? item.documentId).filter(Boolean)
      : []
    const checkedIds = objects.length
      ? objects.filter((item) => item.checked === true).map((item) => item.id ?? item.documentId).filter(Boolean)
      : strings
    return { serviceId: '', requiredIds, checkedIds }
  }

  const serviceId =
    checklist.serviceId ?? checklist.taskId ?? checklist.currentServiceId ?? ''
  const checkedSource =
    checklist.checkedIds ?? checklist.userDocuments ?? checklist.documents ?? []
  const checkedIds = Array.isArray(checkedSource)
    ? checkedSource
        .map((item) => (typeof item === 'string' ? item : item?.id ?? item?.documentId))
        .filter(Boolean)
    : []
  const requiredSource = checklist.requiredIds ?? checklist.items ?? []
  const requiredIds = Array.isArray(requiredSource)
    ? requiredSource
        .map((item) => (typeof item === 'string' ? item : item?.id ?? item?.documentId))
        .filter(Boolean)
    : []

  return { serviceId: String(serviceId ?? ''), requiredIds, checkedIds }
}

function severityFromStatus(status, fallback) {
  if (fallback === BLOCKER || fallback === WARNING) return fallback
  return status === 'mismatch' ||
    status === 'issue' ||
    status === 'expired' ||
    status === 'missing'
    ? BLOCKER
    : WARNING
}

function normaliseBuiltInResults(checkResults, serviceId) {
  const entries = []

  if (Array.isArray(checkResults)) return checkResults

  if (!checkResults || typeof checkResults !== 'object') return entries

  const photoResult = checkResults.photoResult ?? null
  if (photoResult) {
    const documentId =
      photoResult.documentId ?? PHOTO_DOCUMENTS[photoResult.docId] ?? null
    const checks = asArray(photoResult.checks)
    for (const check of checks) {
      if (!check || check.status === 'match' || check.status === 'pass') continue
      entries.push({
        id: `photo-${check.id ?? 'quality'}`,
        documentId,
        type: 'poor_quality',
        status: check.status,
        message: '',
      })
    }
    if (
      checks.length === 0 &&
      photoResult.overall &&
      photoResult.overall !== 'pass'
    ) {
      entries.push({
        id: 'photo-quality',
        documentId,
        type: 'poor_quality',
        status: photoResult.overall,
        message: '',
      })
    }
  }

  const detailsResult = checkResults.detailsResult ?? null
  if (detailsResult) {
    for (const field of asArray(detailsResult.fields)) {
      if (!field || field.status === 'match' || field.status === 'pass') continue
      entries.push({
        id: `details-${field.field ?? 'field'}`,
        documentId:
          field.documentId ??
          DETAILS_DOCUMENTS[field.field]?.[serviceId] ??
          null,
        type: 'mismatch',
        status: field.status,
        message: Array.isArray(field.reasons) ? field.reasons.join(' ') : '',
      })
    }
  }

  // Format checks have no checklist document of their own, so they are only
  // used when the caller supplies an explicit documentId.
  const knownKeys = new Set(['photoResult', 'detailsResult', 'formatResults'])
  for (const [key, value] of Object.entries(checkResults)) {
    if (knownKeys.has(key) || !value || typeof value !== 'object') continue
    entries.push({ id: key, ...value })
  }

  return entries
}

/**
 * Turn check results and the user's marked documents into plain-language
 * issues. Blockers are returned before warnings.
 */
export function detectIssues(checkResults, checklist) {
  const { serviceId, requiredIds, checkedIds } = readChecklist(checklist)
  const checked = new Set(checkedIds)
  const required = requiredIds.length
    ? requiredIds
    : serviceDocuments(serviceId).map((doc) => doc.id)
  const issues = []
  const usedIds = new Set()

  function addIssue(issue) {
    if (!issue?.documentId || !ISSUE_TYPES.includes(issue.type)) return
    let id = issue.id ?? `${issue.documentId}-${issue.type}`
    if (usedIds.has(id)) id = `${id}-${issues.length + 1}`
    usedIds.add(id)

    const problem = problemFor(issue.documentId, issue.type)
    const message =
      issue.message ||
      (problem ? `${problem.title}: ${problem.reason}` : UNKNOWN_MESSAGE)

    issues.push({
      id,
      documentId: issue.documentId,
      type: issue.type,
      severity: severityFromStatus(issue.status, issue.severity),
      message,
    })
  }

  for (const documentId of required) {
    if (checked.has(documentId)) continue
    addIssue({
      id: `${documentId}-missing`,
      documentId,
      type: 'missing',
      status: 'missing',
    })
  }

  for (const entry of normaliseBuiltInResults(checkResults, serviceId)) {
    addIssue(entry)
  }

  const rank = (issue) => (issue.severity === BLOCKER ? 0 : 1)
  return issues.sort(
    (first, second) => rank(first) - rank(second) || first.id.localeCompare(second.id),
  )
}

/** Return the recorded fix details for an issue, with a safe fallback. */
export function getFixSteps(issue) {
  const problem = problemFor(issue?.documentId, issue?.type)
  if (problem) return { ...problem }

  return {
    title: UNKNOWN_STEP,
    reason: UNKNOWN_MESSAGE,
    steps: [`${UNKNOWN_STEP}.`],
    whereToGo: UNKNOWN_MESSAGE,
    documentsNeeded: [],
    officialLink: UNKNOWN_MESSAGE,
    sourceNote: UNKNOWN_MESSAGE,
  }
}

function orderDocuments(serviceId) {
  const docs = serviceDocuments(serviceId)
  const byId = new Map(docs.map((doc) => [doc.id, doc]))
  const ids = docs.map((doc) => doc.id).sort()
  const visited = new Set()
  const visiting = new Set()
  const order = []

  function visit(id) {
    if (visited.has(id) || visiting.has(id)) return
    visiting.add(id)
    const prerequisites = byId.get(id)?.prerequisites ?? []
    for (const prerequisite of prerequisites) {
      if (byId.has(prerequisite)) visit(prerequisite)
    }
    visiting.delete(id)
    visited.add(id)
    order.push(id)
  }

  for (const id of ids) visit(id)
  return order
}

/**
 * Build an ordered roadmap. Prerequisites come first. A document with an
 * unmet prerequisite is blocked, even if the user already has it.
 */
export function buildRoadmap(serviceId, userDocuments, issues) {
  if (!serviceId) return []

  const order = orderDocuments(serviceId)
  if (order.length === 0) return []

  const documents = new Set(order)
  const owned = new Set(
    asArray(userDocuments && typeof userDocuments === 'object' && !Array.isArray(userDocuments)
      ? (userDocuments.checkedIds ?? userDocuments.userDocuments ?? [])
      : userDocuments)
      .map((item) => (typeof item === 'string' ? item : item?.id ?? item?.documentId))
      .filter((id) => documents.has(id)),
  )
  const needsFix = new Set(
    asArray(issues)
      .filter((issue) => issue && documents.has(issue.documentId))
      .map((issue) => issue.documentId),
  )

  const preliminary = new Map()
  for (const documentId of order) {
    const direct = !owned.has(documentId)
      ? 'to_get'
      : needsFix.has(documentId)
        ? 'needs_fix'
        : 'done'
    preliminary.set(documentId, direct)
  }

  return order.map((documentId, index) => {
    const prerequisites = (findDocument(documentId)?.prerequisites ?? []).filter(
      (id) => documents.has(id),
    )
    const direct = preliminary.get(documentId)
    const blockedBy = prerequisites.filter((id) => preliminary.get(id) !== 'done')
    const status = blockedBy.length > 0 ? 'blocked' : direct

    return {
      documentId,
      order: index + 1,
      status,
      blockedBy,
    }
  })
}

/** First actionable roadmap item, or null when nothing can be done yet. */
export function getNextAction(roadmap) {
  for (const item of asArray(roadmap)) {
    if (
      item &&
      (item.status === 'needs_fix' || item.status === 'to_get') &&
      (!Array.isArray(item.blockedBy) || item.blockedBy.length === 0)
    ) {
      return item
    }
  }
  return null
}

/** Progress counts. Total zero never divides by zero. */
export function getProgress(roadmap) {
  const items = asArray(roadmap)
  const done = items.filter((item) => item?.status === 'done').length
  const total = items.length
  const percent = total === 0 ? 0 : Math.round((done / total) * 100)
  return { done, total, percent }
}
