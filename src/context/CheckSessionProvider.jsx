import { useCallback, useMemo, useState } from 'react'
import { CheckSessionContext } from './useCheckSession.js'
import { createInitialDetailDocs } from '../utils/detailsForm.js'
import { EMPTY_FORMAT_INPUTS, checkFormats } from '../utils/formatChecks.js'

/**
 * In-memory session for the three extra tools.
 *
 * Personal details, document numbers and check results live ONLY in React
 * state. They are never written to localStorage, sessionStorage, cookies or
 * the URL, so a page refresh clears them. Each result page tells the user
 * when that happens.
 */
export function CheckSessionProvider({ children }) {
  const [detailsDocs, setDetailsDocs] = useState(() => createInitialDetailDocs())
  const [detailsResult, setDetailsResult] = useState(null)
  const [photoResult, setPhotoResult] = useState(null)
  const [formatInputs, setFormatInputs] = useState(EMPTY_FORMAT_INPUTS)
  const [fixItState, setFixItState] = useState({
    serviceId: '',
    userDocuments: [],
  })

  const setFixItService = useCallback((serviceId) => {
    setFixItState({ serviceId, userDocuments: [] })
  }, [])

  const toggleFixItDocument = useCallback((documentId) => {
    setFixItState((previous) => {
      const owned = previous.userDocuments ?? []
      return {
        ...previous,
        userDocuments: owned.includes(documentId)
          ? owned.filter((id) => id !== documentId)
          : [...owned, documentId],
      }
    })
  }, [])

  // Format results are derived from the in-memory inputs, so they are always
  // up to date and available to the Fix-It Guide later.
  const formatResults = useMemo(() => checkFormats(formatInputs), [formatInputs])

  const setFormatInput = useCallback((field, value) => {
    setFormatInputs((previous) => ({ ...previous, [field]: value }))
  }, [])

  const clearFormats = useCallback(() => {
    setFormatInputs(EMPTY_FORMAT_INPUTS)
  }, [])

  const value = useMemo(
    () => ({
      detailsDocs,
      setDetailsDocs,
      detailsResult,
      setDetailsResult,
      // Photo results hold numbers and statuses only. The photo itself and
      // its preview URL never leave the PhotoCheck page.
      photoResult,
      setPhotoResult,
      formatInputs,
      formatResults,
      setFormatInput,
      clearFormats,
      fixItState,
      setFixItService,
      toggleFixItDocument,
    }),
    [
      detailsDocs,
      detailsResult,
      photoResult,
      formatInputs,
      formatResults,
      setFormatInput,
      clearFormats,
      fixItState,
      setFixItService,
      toggleFixItDocument,
    ],
  )

  return (
    <CheckSessionContext.Provider value={value}>
      {children}
    </CheckSessionContext.Provider>
  )
}

export default CheckSessionProvider
