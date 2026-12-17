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

function encodePayload(value) {
  const bytes = new TextEncoder().encode(JSON.stringify(value))
  let binary = ''
  bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

export function decodeSharePayload(value) {
  try {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/')
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4))
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
    return JSON.parse(new TextDecoder().decode(bytes))
  } catch {
    return null
  }
}

/**
 * Build the absolute URL used by the Share button. Pass `window.location.origin`
 * from the browser; tests can pass a fake origin.
 */
export function buildShareUrl(task, answers = {}, origin = '', checkedIds = []) {
  const params = new URLSearchParams({ s: task?.id ?? '', a: encodePayload(normalizeAnswers(task, answers)), c: encodePayload(checkedIds) })
  const path = task?.id ? `/task/${encodeURIComponent(task.id)}/checklist?${params}` : '/'
  const base =
    typeof origin === 'string' ? origin.trim().replace(/\/+$/, '') : ''

  return base ? `${base}${path}` : path
}
