/**
 * Helpers for shareable checklist links.
 *
 * Only the task id and the option values for that task's questions belong in
 * the URL. Anything else (names, file numbers, tracking parameters) is
 * deliberately dropped.
 */

/**
 * Keep only the answers that the task actually asked for, in question order.
 * Unknown query parameters never become part of a share link or storage key.
 */
export function normalizeAnswers(task, answers = {}) {
  if (!task || !Array.isArray(task.questions)) return {}

  const normalized = {}
  for (const question of task.questions) {
    const value = answers?.[question.id]
    if (typeof value === 'string' && value.length > 0) {
      normalized[question.id] = value
    }
  }
  return normalized
}

/**
 * Check whether every question has one of its real option values.
 * Returns the missing and invalid question ids so the page can explain
 * exactly why a shared link cannot be rebuilt.
 */
export function validateAnswers(task, answers = {}) {
  if (!task || !Array.isArray(task.questions)) {
    return { isValid: false, missing: [], invalid: [] }
  }

  const missing = []
  const invalid = []

  for (const question of task.questions) {
    const value = answers?.[question.id]

    if (typeof value !== 'string' || value.length === 0) {
      missing.push(question.id)
      continue
    }

    const choices = Array.isArray(question.options) ? question.options : []
    if (!choices.some((option) => option.value === value)) {
      invalid.push(question.id)
    }
  }

  return {
    isValid: missing.length === 0 && invalid.length === 0,
    missing,
    invalid,
  }
}

/**
 * Build the in-app path for a checklist, for example:
 *   /task/passport/checklist?applicationType=fresh&age=adult
 */
export function buildChecklistPath(task, answers = {}) {
  if (!task?.id) return '/'

  const params = new URLSearchParams(normalizeAnswers(task, answers)).toString()
  const path = `/task/${encodeURIComponent(task.id)}/checklist`

  return params ? `${path}?${params}` : path
}

/**
 * Build the absolute URL used by the Share button. Pass `window.location.origin`
 * from the browser; tests can pass a fake origin.
 */
export function buildShareUrl(task, answers = {}, origin = '') {
  const path = buildChecklistPath(task, answers)
  const base =
    typeof origin === 'string' ? origin.trim().replace(/\/+$/, '') : ''

  return base ? `${base}${path}` : path
}
