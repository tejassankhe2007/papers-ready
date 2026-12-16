/** True only when this page load came from a refresh. Uses no storage. */
export function wasReloaded() {
  try {
    const entries = performance.getEntriesByType?.('navigation')
    return entries?.[0]?.type === 'reload'
  } catch {
    return false
  }
}
