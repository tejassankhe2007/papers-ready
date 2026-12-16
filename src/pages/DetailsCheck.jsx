import { useRef, useState } from 'react'
import {
  AlertTriangle,
  Plus,
  RotateCcw,
  SearchCheck,
  Trash2,
} from 'lucide-react'
import Callout from '../components/Callout.jsx'
import DetailsResult from '../components/DetailsResult.jsx'
import FormatChecks from '../components/FormatChecks.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useCheckSession } from '../context/useCheckSession.js'
import { compareDetails } from '../utils/compareDetails.js'
import {
  DETAIL_DOC_TYPES,
  canAddDetailDoc,
  canRemoveDetailDoc,
  createDetailDoc,
  createInitialDetailDocs,
  pickNextDocType,
  validateDetailsDocs,
} from '../utils/detailsForm.js'
import { useLanguage } from '../language.js'

const DOC_TYPE_LABEL_KEYS = {
  pan: 'detailsCheck.panCard',
  'voter-id': 'detailsCheck.voterId',
}

const FIELD_ERROR_KEYS = {
  name: 'detailsCheck.errorName',
  dob: 'detailsCheck.errorDob',
  address: 'detailsCheck.errorAddress',
  docType: 'detailsCheck.errorDocType',
}

/** True only when this page load came from a refresh. Uses no storage. */
function wasReloaded() {
  try {
    const entries = performance.getEntriesByType?.('navigation')
    return entries?.[0]?.type === 'reload'
  } catch {
    return false
  }
}

function fieldClass(hasError) {
  return `input mt-1 ${
    hasError ? 'border-risk focus:border-risk focus:ring-risk/15' : ''
  }`
}

function DetailsCheck() {
  const { t } = useLanguage()
  const {
    detailsDocs,
    setDetailsDocs,
    detailsResult,
    setDetailsResult,
    clearFormats,
  } = useCheckSession()
  const [showReloadNotice] = useState(wasReloaded)
  const [fieldErrors, setFieldErrors] = useState(() => [])
  const [attempted, setAttempted] = useState(false)
  const summaryRef = useRef(null)
  const resultsRef = useRef(null)

  const canAdd = canAddDetailDoc(detailsDocs)
  const canRemove = canRemoveDetailDoc(detailsDocs)

  function clearFieldError(index, field) {
    setFieldErrors((previous) =>
      previous.map((entry, position) => {
        if (position !== index || !entry?.[field]) return entry
        const next = { ...entry }
        delete next[field]
        return next
      }),
    )
  }

  function clearResult() {
    setDetailsResult(null)
  }

  function updateDoc(index, field, value) {
    clearResult()
    clearFieldError(index, field)
    setDetailsDocs(
      detailsDocs.map((doc, position) =>
        position === index ? { ...doc, [field]: value } : doc,
      ),
    )
  }

  function addDoc() {
    if (!canAdd) return
    clearResult()
    setDetailsDocs([
      ...detailsDocs,
      createDetailDoc(pickNextDocType(detailsDocs)),
    ])
  }

  function removeDoc(index) {
    if (!canRemove) return
    clearResult()
    setFieldErrors((previous) =>
      previous.filter((_, position) => position !== index),
    )
    setDetailsDocs(detailsDocs.filter((_, position) => position !== index))
  }

  function resetForm() {
    setDetailsDocs(createInitialDetailDocs())
    setDetailsResult(null)
    clearFormats()
    setFieldErrors([])
    setAttempted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    setAttempted(true)
    const validation = validateDetailsDocs(detailsDocs)
    setFieldErrors(validation.errors)
    if (!validation.isValid) {
      setDetailsResult(null)
      // Move focus to the error summary so keyboard and screen-reader users
      // hear what needs fixing.
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    // Results are derived from the current form entries and kept only in
    // in-memory React state (Context), never in storage or the URL.
    setDetailsResult(compareDetails(detailsDocs))
    // Move focus to the result heading after it renders so keyboard and
    // screen-reader users land on the outcome.
    requestAnimationFrame(() => resultsRef.current?.focus())
  }

  const hasErrors =
    attempted &&
    (fieldErrors.some((entry) => entry && Object.keys(entry).length > 0) ||
      detailsDocs.length < 2)

  return (
    <div className="bg-page">
      <PageHeader
        title={t('detailsCheck.title')}
        description={t('detailsCheck.intro')}
        breadcrumbs={[
          { label: t('common.home'), to: '/' },
          { label: t('common.detailsCheck') },
        ]}
      >
        <span className="badge-neutral">
          <SearchCheck aria-hidden="true" className="h-3.5 w-3.5" />
          {t('detailsCheck.eyebrow')}
        </span>
      </PageHeader>

      <div className="container-narrow py-8 sm:py-12">
        <Callout variant="official" title={t('detailsCheck.privacyTitle')}>
          <p>{t('detailsCheck.privacyBody')}</p>
        </Callout>

        {showReloadNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-card border border-warn/30 bg-warn-tint p-4 text-sm leading-relaxed text-warn"
          >
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p>{t('detailsCheck.reloadNotice')}</p>
          </div>
        )}

        <form
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit}
          className="mt-6 space-y-4"
        >
          {hasErrors && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="alert"
              className="rounded-card border border-risk/30 bg-risk-tint p-4 text-sm text-risk focus:outline-none"
            >
              <p className="font-medium">{t('detailsCheck.errorSummary')}</p>
              {detailsDocs.length < 2 && (
                <p className="mt-1">{t('detailsCheck.errorMinDocs')}</p>
              )}
            </div>
          )}

          {detailsDocs.map((doc, index) => {
            const errors = fieldErrors[index] ?? {}
            const number = index + 1
            const idBase = `detail-doc-${index}`
            const nameErrorId = `${idBase}-name-error`
            const dobErrorId = `${idBase}-dob-error`
            const addressErrorId = `${idBase}-address-error`
            const typeErrorId = `${idBase}-type-error`

            return (
              <section
                key={doc.key}
                aria-label={t('detailsCheck.documentLabel', { number })}
                className="card"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl tracking-[-0.04em] text-ink">
                    {t('detailsCheck.documentLabel', { number })}
                  </h2>
                  {canRemove && (
                    <button
                      type="button"
                      onClick={() => removeDoc(index)}
                      aria-label={t('detailsCheck.removeAria', { number })}
                      className="btn-ghost min-h-touch px-3 text-sm text-secondary hover:text-risk"
                    >
                      <Trash2 aria-hidden="true" className="h-4 w-4" />
                      {t('detailsCheck.removeDocument')}
                    </button>
                  )}
                </div>

                <div className="mt-4 space-y-4">
                  <div>
                    <label
                      htmlFor={`${idBase}-type`}
                      className="block text-sm font-medium text-ink"
                    >
                      {t('detailsCheck.documentType')}
                    </label>
                    <select
                      id={`${idBase}-type`}
                      value={doc.docType}
                      onChange={(event) =>
                        updateDoc(index, 'docType', event.target.value)
                      }
                      aria-invalid={errors.docType ? 'true' : undefined}
                      aria-describedby={errors.docType ? typeErrorId : undefined}
                      className={fieldClass(errors.docType)}
                    >
                      {DETAIL_DOC_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {t(DOC_TYPE_LABEL_KEYS[type])}
                        </option>
                      ))}
                    </select>
                    {errors.docType && (
                      <p
                        id={typeErrorId}
                        className="mt-1 text-sm font-medium text-risk"
                      >
                        {t(FIELD_ERROR_KEYS.docType)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${idBase}-name`}
                      className="block text-sm font-medium text-ink"
                    >
                      {t('detailsCheck.nameLabel')}
                    </label>
                    <input
                      id={`${idBase}-name`}
                      type="text"
                      value={doc.name}
                      onChange={(event) =>
                        updateDoc(index, 'name', event.target.value)
                      }
                      placeholder={t('detailsCheck.namePlaceholder')}
                      autoComplete="off"
                      autoCapitalize="characters"
                      spellCheck="false"
                      aria-invalid={errors.name ? 'true' : undefined}
                      aria-describedby={errors.name ? nameErrorId : undefined}
                      className={fieldClass(errors.name)}
                    />
                    {errors.name && (
                      <p
                        id={nameErrorId}
                        className="mt-1 text-sm font-medium text-risk"
                      >
                        {t(FIELD_ERROR_KEYS.name)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${idBase}-dob`}
                      className="block text-sm font-medium text-ink"
                    >
                      {t('detailsCheck.dobLabel')}
                    </label>
                    <input
                      id={`${idBase}-dob`}
                      type="text"
                      inputMode="text"
                      value={doc.dob}
                      onChange={(event) =>
                        updateDoc(index, 'dob', event.target.value)
                      }
                      placeholder={t('detailsCheck.dobPlaceholder')}
                      autoComplete="off"
                      spellCheck="false"
                      aria-invalid={errors.dob ? 'true' : undefined}
                      aria-describedby={
                        errors.dob
                          ? `${dobErrorId} ${idBase}-dob-hint`
                          : `${idBase}-dob-hint`
                      }
                      className={fieldClass(errors.dob)}
                    />
                    <p
                      id={`${idBase}-dob-hint`}
                      className="mt-1 text-xs text-secondary"
                    >
                      {t('detailsCheck.dobHint')}
                    </p>
                    {errors.dob && (
                      <p
                        id={dobErrorId}
                        className="mt-1 text-sm font-medium text-risk"
                      >
                        {t(FIELD_ERROR_KEYS.dob)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${idBase}-address`}
                      className="block text-sm font-medium text-ink"
                    >
                      {t('detailsCheck.addressLabel')}
                    </label>
                    <textarea
                      id={`${idBase}-address`}
                      rows={3}
                      value={doc.address}
                      onChange={(event) =>
                        updateDoc(index, 'address', event.target.value)
                      }
                      placeholder={t('detailsCheck.addressPlaceholder')}
                      autoComplete="off"
                      spellCheck="false"
                      aria-invalid={errors.address ? 'true' : undefined}
                      aria-describedby={
                        errors.address
                          ? `${addressErrorId} ${idBase}-address-hint`
                          : `${idBase}-address-hint`
                      }
                      className={`${fieldClass(errors.address)} resize-y`}
                    />
                    <p
                      id={`${idBase}-address-hint`}
                      className="mt-1 text-xs text-secondary"
                    >
                      {t('detailsCheck.addressHint')}
                    </p>
                    {errors.address && (
                      <p
                        id={addressErrorId}
                        className="mt-1 text-sm font-medium text-risk"
                      >
                        {t(FIELD_ERROR_KEYS.address)}
                      </p>
                    )}
                  </div>
                </div>
              </section>
            )
          })}

          {canAdd && (
            <button
              type="button"
              onClick={addDoc}
              className="btn-outline w-full border-2 border-dashed"
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              {t('detailsCheck.addDocument')}
            </button>
          )}
          <p className="text-xs text-secondary">
            {t('detailsCheck.docCountHint')}
          </p>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
            <button type="submit" className="btn-primary">
              <SearchCheck aria-hidden="true" className="h-4 w-4" />
              {t('detailsCheck.submit')}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="btn-secondary"
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              {t('detailsCheck.clear')}
            </button>
          </div>
        </form>

        {/* Results stay in in-memory Context. A refresh clears both the inputs
            and this result, and the reload notice above explains that. */}
        <DetailsResult result={detailsResult} headingRef={resultsRef} />

        <FormatChecks />
      </div>
    </div>
  )
}

export default DetailsCheck
