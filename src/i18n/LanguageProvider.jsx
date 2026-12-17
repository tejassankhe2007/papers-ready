import { useCallback, useEffect, useMemo, useState } from 'react'
import { getBrowserStorage } from '../utils/checklistStorage.js'
import {
  normalizeLanguage,
  readLanguage,
  writeLanguage,
} from './languageStorage.js'
import { formatDate, localizeField, translate } from './translations.js'
import { LanguageContext } from './useLanguage.js'

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() =>
    readLanguage(getBrowserStorage()),
  )

  // Keep the document language and the saved preference in sync. `lang` also
  // switches the body to Noto Sans Devanagari through index.css.
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language
    }
    writeLanguage(getBrowserStorage(), language)
  }, [language])

  const setLanguage = useCallback((nextLanguage) => {
    setLanguageState(normalizeLanguage(nextLanguage))
  }, [])

  const value = useMemo(
    () => ({
      language,
      isHindi: language === 'hi',
      setLanguage,
      t: (key, values) => translate(language, key, values),
      field: (item, fieldName) => localizeField(item, fieldName, language),
      formatDate: (value) => formatDate(value, language),
    }),
    [language, setLanguage],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
