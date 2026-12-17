/**
 * Form helpers for the Details-Match Checker (Feature 1, Step 1).
 *
 * Only PAN Card and Voter ID are supported for now. These helpers are pure so
 * they can be tested with plain Node as well as used by the React page.
 *
 * Nothing here stores, trims or logs the user's values. Validation only checks
 * that a field has some non-whitespace text.
 */

export const DETAIL_DOC_TYPES = ['pan', 'voter-id']
export const DETAIL_FIELDS = ['name', 'dob', 'address']
export const MIN_DETAIL_DOCS = 2
export const MAX_DETAIL_DOCS = 4

let entryCounter = 0

/** One blank document entry. `key` is only a React key, never user data. */
export function createDetailDoc(docType = 'pan') {
  entryCounter += 1
  return {
    key: `detail-doc-${entryCounter}`,
    docType: DETAIL_DOC_TYPES.includes(docType) ? docType : 'pan',
    name: '',
    dob: '',
    address: '',
  }
}

/** The form starts with the two supported documents. */
export function createInitialDetailDocs() {
  return [createDetailDoc('pan'), createDetailDoc('voter-id')]
}

export function canAddDetailDoc(docs) {
  return Array.isArray(docs) && docs.length < MAX_DETAIL_DOCS
}

export function canRemoveDetailDoc(docs) {
  return Array.isArray(docs) && docs.length > MIN_DETAIL_DOCS
}

/** The next document type that is not in the form yet, to avoid duplicates. */
export function pickNextDocType(docs = []) {
  const used = new Set((Array.isArray(docs) ? docs : []).map((doc) => doc?.docType))
  return DETAIL_DOC_TYPES.find((type) => !used.has(type)) ?? DETAIL_DOC_TYPES[0]
}

/** Field-level errors for one document entry: { name?, dob?, address?, docType? } */
export function validateDetailDoc(doc) {
  const errors = {}

  if (!DETAIL_DOC_TYPES.includes(doc?.docType)) {
    errors.docType = true
  }

  for (const field of DETAIL_FIELDS) {
    const value = doc?.[field]
    if (typeof value !== 'string' || value.trim().length === 0) {
      errors[field] = true
    }
  }

  return errors
}

/**
 * Validate the whole form.
 * Returns { isValid, docCountError, errors } where `errors[i]` holds the
 * field errors for document i.
 */
export function validateDetailsDocs(docs) {
  const list = Array.isArray(docs) ? docs : []
  const docCountError =
    list.length < MIN_DETAIL_DOCS || list.length > MAX_DETAIL_DOCS
  const errors = list.map(validateDetailDoc)
  const isValid =
    !docCountError && errors.every((entry) => Object.keys(entry).length === 0)

  return { isValid, docCountError, errors }
}
