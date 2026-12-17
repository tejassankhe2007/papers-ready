const KEY_PREFIX = 'papers-ready:draft:v1'

/**
 * The question flow keeps its answers in `sessionStorage` so that going Back
 * from the checklist, or refreshing the question page, does not lose them.
 *
 * Only option values are stored (for example `applicationType=fresh`). Nothing
 * typed by the user is ever saved, because the flow never asks for personal
 * details — no names, numbers or documents.
 *
 * One key per task id, so two services can never share answers.
 */
export function buildDraftKey(taskId) {
  const safeId =
    typeof taskId === 'string' && taskId.trim().length > 0 ? taskId : 'unknown'
  return `${KEY_PREFIX}:${safeId}`
}

/** sessionStorage, or null when the browser blocks it. */
export function getDraftStorage() {
  if (typeof window === 'undefined') return null
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}

function hasAnswersBefore(questions, answers, index) {
  for (let position = 0; position < index; position += 1) {
    if (!answers[questions[position].id]) return false
  }
  return true
}

/**
 * Keep only real answers for real options, and pick a question position that
 * does not skip an unanswered question. Corrupt input becomes a fresh start.
 */
export function sanitizeDraft(task, value) {
  const questions = Array.isArray(task?.questions) ? task.questions : []
  const answers = {}

  if (questions.length === 0 || !value || typeof value !== 'object') {
    return { answers, currentIndex: 0 }
  }

  const rawAnswers =
    value.answers && typeof value.answers === 'object' ? value.answers : {}

  for (const question of questions) {
    const answer = rawAnswers[question.id]
    if (typeof answer !== 'string' || answer.length === 0) continue

    const options = Array.isArray(question.options) ? question.options : []
    if (options.some((option) => option.value === answer)) {
      answers[question.id] = answer
    }
  }

  // Default position: the first question that still needs an answer.
  let currentIndex = 0
  while (
    currentIndex < questions.length - 1 &&
    answers[questions[currentIndex].id]
  ) {
    currentIndex += 1
  }

  // A saved position is only honoured when nothing before it is missing.
  const storedIndex = value.currentIndex
  if (
    Number.isInteger(storedIndex) &&
    storedIndex >= 0 &&
    storedIndex < questions.length &&
    hasAnswersBefore(questions, answers, storedIndex)
  ) {
    currentIndex = storedIndex
  }

  return { answers, currentIndex }
}

/** Read a saved draft. `ok: false` means storage or the saved JSON is broken. */
export function readDraft(storage, task) {
  if (!storage || !task?.id) return { answers: {}, currentIndex: 0, ok: false }

  try {
    const raw = storage.getItem(buildDraftKey(task.id))
    if (!raw) return { answers: {}, currentIndex: 0, ok: true }

    const parsed = JSON.parse(raw)
    return { ...sanitizeDraft(task, parsed), ok: true }
  } catch {
    return { answers: {}, currentIndex: 0, ok: false }
  }
}

/** Save the answers and the current question position. */
export function writeDraft(storage, task, draft) {
  if (!storage || !task?.id) return false

  const { answers, currentIndex } = sanitizeDraft(task, draft)
  try {
    storage.setItem(
      buildDraftKey(task.id),
      JSON.stringify({ answers, currentIndex }),
    )
    return true
  } catch {
    return false
  }
}

/** Drop the draft for one task, for example when the user starts over. */
export function clearDraft(storage, taskId) {
  if (!storage || !taskId) return false
  try {
    storage.removeItem(buildDraftKey(taskId))
    return true
  } catch {
    return false
  }
}
