import { useEffect, useCallback, useMemo, useState } from 'react'
import {
  LanguageContext,
  STORAGE_KEY,
  hindi,
  readLang,
} from '../language.js'

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(readLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en'
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // A blocked storage should never break the toggle.
    }
  }, [lang])

  const t = useCallback(
    (english) => (lang === 'hi' ? (hindi[english] ?? english) : english),
    [lang],
  )

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t])

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export default LanguageProvider
