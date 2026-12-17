export const LANGUAGE_STORAGE_KEY = 'papers-ready:language:v1'

/**
 * Only English and Hindi are supported. Anything else falls back to English.
 */
export function normalizeLanguage(value) {
  return value === 'hi' ? 'hi' : 'en'
}

export function readLanguage(storage) {
  if (!storage) return 'en'
  try {
    return normalizeLanguage(storage.getItem(LANGUAGE_STORAGE_KEY))
  } catch {
    return 'en'
  }
}

export function writeLanguage(storage, language) {
  if (!storage) return false
  try {
    storage.setItem(LANGUAGE_STORAGE_KEY, normalizeLanguage(language))
    return true
  } catch {
    return false
  }
}
