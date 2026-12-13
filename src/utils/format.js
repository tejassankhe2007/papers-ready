/**
 * Shared formatting helpers for the task data.
 *
 * `fee` and `processingTime` can be plain strings or objects shaped like
 * `{ summary, rows?, note, source }`. Always render the summary, never the
 * raw object.
 */

export function formatDate(value) {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function factText(value) {
  if (!value) return null
  if (typeof value === 'string') return value
  if (typeof value === 'object') return value.summary ?? value.note ?? null
  return null
}
