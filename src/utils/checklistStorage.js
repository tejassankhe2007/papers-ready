const KEY_PREFIX = 'papers-ready:checked:v1'

/**
 * Access localStorage without throwing when the browser blocks it
 * (private mode, disabled storage, embedded webviews, etc.).
 */
export function getBrowserStorage() {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage
  } catch {
    return null
  }
}

/**
 * Build a stable storage key for one task + one exact set of answers.
 * Question order comes from tasks.json, so two URLs with the same answers
 * in a different query order still share the same saved ticks.
 */
export function buildChecklistStorageKey(task, answers = {}) {
  const taskId = task?.id ?? 'unknown'
  const questionIds = Array.isArray(task?.questions)
    ? task.questions.map((question) => question.id)
    : Object.keys(answers).sort()

  const answerParts = questionIds
    .map((questionId) => {
      const value = answers?.[questionId]
      return typeof value === 'string' && value.length > 0
        ? `${encodeURIComponent(questionId)}=${encodeURIComponent(value)}`
        : null
    })
    .filter(Boolean)

  return `${KEY_PREFIX}:${taskId}:${answerParts.length ? answerParts.join('&') : 'no-answers'}`
}

/**
 * Keep only real document ids, remove duplicates, and ignore junk values.
 */
export function sanitizeCheckedIds(value, validIds = null) {
  if (!Array.isArray(value)) return []

  const allowed = validIds ? new Set(validIds) : null
  const seen = new Set()

  return value.filter((id) => {
    if (typeof id !== 'string' || seen.has(id)) return false
    if (allowed && !allowed.has(id)) return false
    seen.add(id)
    return true
  })
}

/**
 * Read saved ticks. `ok: false` means storage or the saved JSON is broken;
 * the caller can still keep working in memory.
 */
export function readCheckedIds(storage, key, validIds = null) {
  if (!storage || !key) return { ids: [], ok: false }

  try {
    const raw = storage.getItem(key)
    if (!raw) return { ids: [], ok: true }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return { ids: [], ok: false }

    return { ids: sanitizeCheckedIds(parsed, validIds), ok: true }
  } catch {
    return { ids: [], ok: false }
  }
}

export function writeCheckedIds(storage, key, ids) {
  if (!storage || !key) return false
  try {
    storage.setItem(key, JSON.stringify(sanitizeCheckedIds(ids)))
    return true
  } catch {
    return false
  }
}

export function clearCheckedIds(storage, key) {
  if (!storage || !key) return false
  try {
    storage.removeItem(key)
    return true
  } catch {
    return false
  }
}
