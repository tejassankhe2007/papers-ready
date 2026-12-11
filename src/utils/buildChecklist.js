/**
 * Build the document checklist for a task from the user's answers.
 *
 * A document is kept only when every condition in its `showIf` object
 * matches the answers. An empty or missing `showIf` means "always show".
 *
 * Condition shape:
 *   showIf: { applicationType: ["reissue"], ageGroup: ["minor"] }
 * Every key must match. Values are compared against the answer for that key.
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

export default buildChecklist
