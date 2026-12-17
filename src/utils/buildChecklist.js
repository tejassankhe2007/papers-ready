/**
 * Build the document checklist for a task from the user's answers.
 *
 * A document is kept only when every condition in its `showIf` object
 * matches the answers. An empty or missing `showIf` means "always show".
 *
 * Condition shape:
 *   showIf: { applicationType: "renewal", age: "minor" }
 * Every key must match. A value may also be an array of accepted answers.
 *
 * @param {object} task - A task object from tasks.json.
 * @param {Record<string, string>} answers - Question id -> chosen option value.
 * @returns {Array<object>} The documents that apply.
 */
export function buildChecklist(task, answers = {}) {
  if (!task || !Array.isArray(task.documents)) return []

  const safeAnswers = answers && typeof answers === 'object' ? answers : {}

  return task.documents.filter((document) => {
    const conditions = document?.showIf

    // No conditions (or an empty object) means the document always applies.
    if (!conditions || typeof conditions !== 'object') return true

    return Object.entries(conditions).every(([questionId, allowed]) => {
      const accepted = Array.isArray(allowed) ? allowed : [allowed]
      return accepted.includes(safeAnswers[questionId])
    })
  })
}

/**
 * Calculate readiness for the filtered checklist.
 *
 * - Stale or unknown ids never inflate the score.
 * - Duplicate ids are counted once.
 * - An empty checklist is 0% ready, never NaN or Infinity.
 */
export function calculateReadiness(checkedIds, documents) {
  const validDocuments = Array.isArray(documents) ? documents : []
  const totalCount = validDocuments.length
  const validIds = new Set(
    validDocuments.map((document) => document?.id).filter(Boolean),
  )

  const checkedCount = new Set(
    (Array.isArray(checkedIds) ? checkedIds : []).filter((id) =>
      validIds.has(id),
    ),
  ).size

  const percent =
    totalCount === 0 ? 0 : Math.round((checkedCount / totalCount) * 100)

  return {
    checkedCount,
    totalCount,
    percent,
    isReady: totalCount > 0 && checkedCount === totalCount,
  }
}

export default buildChecklist
