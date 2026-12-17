import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Trash2 } from 'lucide-react'
import Callout from '../components/Callout.jsx'
import PageHeader from '../components/PageHeader.jsx'
import PhotoResult from '../components/PhotoResult.jsx'
import PhotoSpecList from '../components/PhotoSpecList.jsx'
import { useCheckSession } from '../context/useCheckSession.js'
import photoSpecs from '../data/photoSpecs.json'
import { useLanguage } from '../language.js'
import { readImageDpi } from '../utils/imageDpi.js'
import {
  MAX_BROWSER_FILE_BYTES,
  SUPPORTED_PHOTO_DOC_IDS,
  detectPhotoFormat,
  evaluatePhoto,
  formatFileSize,
  getDefaultMethod,
  getDocumentMethods,
  getManualSpecs,
  getMethod,
  hasColourFromPixels,
} from '../utils/photoChecks.js'
import { wasReloaded } from '../utils/pageReload.js'

const DPI_HEAD_BYTES = 512 * 1024
const COLOUR_SAMPLE_SIZE = 64

function readImageColour(image) {
  try {
    const canvas = document.createElement('canvas')
    canvas.width = COLOUR_SAMPLE_SIZE
    canvas.height = COLOUR_SAMPLE_SIZE
    const context = canvas.getContext('2d', { willReadFrequently: true })
    if (!context) return null
    context.drawImage(image, 0, 0, COLOUR_SAMPLE_SIZE, COLOUR_SAMPLE_SIZE)
    const imageData = context.getImageData(
      0,
      0,
      COLOUR_SAMPLE_SIZE,
      COLOUR_SAMPLE_SIZE,
    )
    return hasColourFromPixels(imageData)
  } catch {
    return null
  }
}

function PhotoCheck() {
  const { t, lang } = useLanguage()
  const { photoResult, setPhotoResult } = useCheckSession()
  const initialDocId = SUPPORTED_PHOTO_DOC_IDS.includes(photoResult?.docId)
    ? photoResult.docId
    : 'pan'
  const initialMethod = getMethod(
    photoSpecs.documents[initialDocId],
    photoResult?.methodId,
  )
  const [docType, setDocType] = useState(initialDocId)
  const [methodId, setMethodId] = useState(initialMethod?.id ?? '')
  const [showReloadNotice] = useState(wasReloaded)
  const [photo, setPhoto] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const inputRef = useRef(null)
  const previewUrlRef = useRef(null)
  const requestRef = useRef(0)
  const resultsRef = useRef(null)
  const selectionRef = useRef({ docType, methodId })

  // Object URLs and loaded photo metadata live in this component only. They
  // are revoked on change or unmount and never sent to storage or Context.
  useEffect(
    () => () => {
      requestRef.current += 1
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current)
        previewUrlRef.current = null
      }
    },
    [],
  )

  function revokePreview() {
    if (previewUrlRef.current) {
      URL.revokeObjectURL(previewUrlRef.current)
      previewUrlRef.current = null
    }
  }

  function clearPhoto() {
    requestRef.current += 1
    revokePreview()
    setPhoto(null)
    setLoading(false)
    setError(null)
    setPhotoResult(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  function clearResultOnly() {
    setPhotoResult(null)
  }

  function runCheck(targetDocId, targetMethodId, photoMeta) {
    const docSpec = photoSpecs.documents[targetDocId]
    if (!docSpec) {
      setPhotoResult(null)
      return
    }
    setPhotoResult(
      evaluatePhoto({
        docSpec,
        methodId: targetMethodId,
        detectedFormat: photoMeta.format,
        sizeBytes: photoMeta.sizeBytes,
        width: photoMeta.width,
        height: photoMeta.height,
        dpi: photoMeta.dpi,
        hasColour: photoMeta.hasColour,
      }),
    )
  }

  function handleFileChange(event) {
    const file = event.target.files?.[0]
    // Allow choosing the same file again later.
    event.target.value = ''
    if (!file) return

    const requestId = requestRef.current + 1
    requestRef.current = requestId
    revokePreview()
    setPhoto(null)
    setLoading(false)
    setError(null)
    setPhotoResult(null)

    if (!file.type || !file.type.startsWith('image/')) {
      setError('Please choose a photo file (JPEG, PNG or WebP).')
      return
    }
    if (file.size > MAX_BROWSER_FILE_BYTES) {
      setError(
        'This file is larger than 20 MB. Please choose a smaller photo.',
      )
      return
    }

    const url = URL.createObjectURL(file)
    previewUrlRef.current = url
    setLoading(true)

    const image = new Image()
    image.onload = async () => {
      if (requestRef.current !== requestId) return
      const width = image.naturalWidth
      const height = image.naturalHeight
      if (!width || !height) {
        revokePreview()
        setLoading(false)
        setError(
          'We could not open this image. Please choose a JPG, PNG or WebP photo.',
        )
        return
      }

      const format = detectPhotoFormat(file.type, file.name)
      let dpi = null
      try {
        const head = new Uint8Array(
          await file.slice(0, DPI_HEAD_BYTES).arrayBuffer(),
        )
        dpi = readImageDpi(head)
      } catch {
        dpi = null
      }
      if (requestRef.current !== requestId) return

      const hasColour = readImageColour(image)
      if (requestRef.current !== requestId) return

      const nextPhoto = {
        previewUrl: url,
        width,
        height,
        sizeBytes: file.size,
        format,
        dpi,
        hasColour,
      }
      setPhoto(nextPhoto)
      setLoading(false)
      const selection = selectionRef.current
      runCheck(selection.docType, selection.methodId, nextPhoto)
      requestAnimationFrame(() => resultsRef.current?.focus())
    }
    image.onerror = () => {
      if (requestRef.current !== requestId) return
      if (previewUrlRef.current === url) {
        URL.revokeObjectURL(url)
        previewUrlRef.current = null
      }
      setLoading(false)
      setPhoto(null)
      setPhotoResult(null)
      setError(
        'We could not open this image. Please choose a JPG, PNG or WebP photo.',
      )
    }
    image.src = url
  }

  function handleDocChange(nextDocId) {
    if (nextDocId === docType) return
    const nextDocSpec = photoSpecs.documents[nextDocId]
    const nextMethod = getDefaultMethod(nextDocSpec)
    const nextMethodId = nextMethod?.id ?? ''
    selectionRef.current = { docType: nextDocId, methodId: nextMethodId }
    setDocType(nextDocId)
    setMethodId(nextMethodId)
    setError(null)
    if (photo) {
      runCheck(nextDocId, nextMethodId, photo)
      requestAnimationFrame(() => resultsRef.current?.focus())
    } else {
      setPhotoResult(null)
    }
  }

  function handleMethodChange(nextMethodId) {
    if (nextMethodId === methodId) return
    selectionRef.current = { docType, methodId: nextMethodId }
    setMethodId(nextMethodId)
    setError(null)
    if (photo) {
      runCheck(docType, nextMethodId, photo)
      requestAnimationFrame(() => resultsRef.current?.focus())
    } else {
      setPhotoResult(null)
    }
  }

  const docSpec = photoSpecs.documents[docType]
  const docName = docSpec
    ? lang === 'hi'
      ? (docSpec.nameHi ?? docSpec.name)
      : docSpec.name
    : ''
  const methods = getDocumentMethods(docSpec)
  const manualSpecs = getManualSpecs(docSpec, methodId)

  return (
    <div className="bg-page">
      <PageHeader
        title={t('Photo quality check')}
        description={t(
          'Check whether your photo matches the official photo rules for PAN Card or Voter ID. Everything runs on this device.',
        )}
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('Photo check') },
        ]}
      />

      <div className="container-narrow py-8 sm:py-12">
        <Callout variant="official" title={t('Your photo stays on your device')}>
          <p>
            {t(
              'The photo is opened only in this tab’s memory to check its format, size, shape, colour and DPI. It is not uploaded, logged or saved anywhere. Refreshing or closing the page clears it.',
            )}
          </p>
        </Callout>

        {showReloadNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-card border border-warn/40 bg-warn-tint p-4 text-sm leading-relaxed text-warn"
          >
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p>
              {t(
                'This page was refreshed, so any photo and results from earlier have been cleared for your privacy. Please choose the photo again.',
              )}
            </p>
          </div>
        )}

        <section className="card mt-6" aria-labelledby="photo-doc-heading">
          <fieldset>
            <legend
              id="photo-doc-heading"
              className="font-display text-xl tracking-[-0.04em] text-ink"
            >
              {t('Which document is this photo for?')}
            </legend>
            <p className="mt-1 text-sm text-secondary">
              {t('Only PAN Card and Voter ID are supported for now.')}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SUPPORTED_PHOTO_DOC_IDS.map((id) => {
                const spec = photoSpecs.documents[id]
                if (!spec) return null
                const label =
                  lang === 'hi' ? (spec.nameHi ?? spec.name) : spec.name
                const checked = docType === id
                return (
                  <label
                    key={id}
                    className={`flex min-h-touch cursor-pointer items-center gap-3 rounded-field border p-4 transition-colors duration-300 ease-gsd focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${
                      checked
                        ? 'border-ink bg-surface-muted ring-1 ring-ink'
                        : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                    }`}
                  >
                    <input
                      type="radio"
                      name="photo-document"
                      value={id}
                      checked={checked}
                      onChange={() => handleDocChange(id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        checked ? 'border-ink' : 'border-hairline-strong'
                      }`}
                    >
                      {checked && (
                        <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                      )}
                    </span>
                    <span className="text-[15px] font-medium text-ink">
                      {label}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </section>

        <section className="card mt-4" aria-labelledby="photo-method-heading">
          <fieldset>
            <legend
              id="photo-method-heading"
              className="font-display text-xl tracking-[-0.04em] text-ink"
            >
              {t('How are you applying?')}
            </legend>
            <p className="mt-1 text-sm text-secondary">
              {t('Official photo rules can differ by application method.')}
            </p>
            <div className="mt-4 space-y-2">
              {methods.map((method) => {
                const label =
                  lang === 'hi'
                    ? (method.nameHi ?? method.name)
                    : method.name
                const checked = methodId === method.id
                return (
                  <label
                    key={method.id}
                    className={`flex min-h-touch cursor-pointer items-start gap-3 rounded-field border p-3.5 transition-colors duration-300 ease-gsd focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${
                      checked
                        ? 'border-ink bg-surface-muted ring-1 ring-ink'
                        : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                    }`}
                  >
                    <input
                      type="radio"
                      name="photo-method"
                      value={method.id}
                      checked={checked}
                      onChange={() => handleMethodChange(method.id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        checked ? 'border-ink' : 'border-hairline-strong'
                      }`}
                    >
                      {checked && (
                        <span className="h-2.5 w-2.5 rounded-full bg-ink" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1 text-[15px] font-medium text-ink">
                      {label}
                    </span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </section>

        <section className="card mt-4" aria-labelledby="photo-file-heading">
          <h2
            id="photo-file-heading"
            className="font-display text-xl tracking-[-0.04em] text-ink"
          >
            {t('Choose the photo you want to check')}
          </h2>
          <p id="photo-file-hint" className="mt-1 text-sm text-secondary">
            {t('JPG, PNG or WebP. The photo stays in this tab only.')}{' '}
            {t(
              'Up to 20 MB. Larger files cannot be checked safely in the browser.',
            )}
          </p>
          <input
            ref={inputRef}
            id="photo-file"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            aria-describedby="photo-file-hint"
            className="mt-4 block w-full cursor-pointer rounded-field border border-hairline-strong bg-surface p-2 text-sm text-secondary file:mr-4 file:cursor-pointer file:rounded-pill file:border-0 file:bg-ink file:px-5 file:py-2.5 file:text-sm file:font-medium file:text-on-ink hover:file:bg-ink-deep focus:outline-none focus:ring-[3px] focus:ring-ink/15"
          />

          {loading && (
            <p role="status" className="mt-3 text-sm text-secondary">
              {t('Checking photo…')}
            </p>
          )}

          {error && (
            <div
              role="alert"
              className="mt-3 flex items-start gap-2 rounded-field border border-risk/30 bg-risk-tint p-3 text-sm leading-relaxed text-risk"
            >
              <AlertTriangle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <p>{t(error)}</p>
            </div>
          )}
        </section>

        {photo && (
          <section className="card mt-4" aria-labelledby="photo-preview-heading">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              <img
                src={photo.previewUrl}
                alt={t('Selected photo preview')}
                className="max-h-64 w-auto max-w-full rounded-field border border-hairline bg-surface-muted object-contain"
              />
              <div className="min-w-0 flex-1">
                <h2
                  id="photo-preview-heading"
                  className="font-display text-xl tracking-[-0.04em] text-ink"
                >
                  {t('Selected photo')}
                </h2>
                <dl className="mt-3 space-y-1.5 text-sm">
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-secondary">{t('File type')}:</dt>
                    <dd lang="en" className="font-medium text-ink">
                      {photo.format}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-secondary">{t('File size')}:</dt>
                    <dd className="font-medium text-ink">
                      {formatFileSize(photo.sizeBytes)}
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-secondary">{t('Image size')}:</dt>
                    <dd className="font-medium text-ink">
                      {photo.width} × {photo.height} px
                    </dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="text-secondary">{t('DPI')}:</dt>
                    <dd className="font-medium text-ink">
                      {photo.dpi !== null
                        ? `${photo.dpi} DPI`
                        : t('Not read from file')}
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-secondary">
                  {t(
                    'The preview is kept only while you stay on this page. It is not stored.',
                  )}
                </p>
                <button
                  type="button"
                  onClick={clearPhoto}
                  className="btn-ghost mt-2 min-h-touch px-3 text-sm text-secondary hover:text-risk"
                >
                  <Trash2 aria-hidden="true" className="h-4 w-4" />
                  {t('Remove photo')}
                </button>
              </div>
            </div>
          </section>
        )}

        {photoResult && !photo && (
          <Callout variant="info" className="mt-4">
            <p>
              {t(
                'Your earlier result is still shown below. The photo preview was cleared because photos are never stored. Choose the photo again to run a new check.',
              )}
            </p>
            <button
              type="button"
              onClick={clearResultOnly}
              className="btn-ghost mt-2 min-h-touch px-3 text-sm text-secondary hover:text-ink"
            >
              <Trash2 aria-hidden="true" className="h-4 w-4" />
              {t('Clear result')}
            </button>
          </Callout>
        )}

        <PhotoResult
          result={photoResult}
          headingRef={resultsRef}
          manualSpecs={manualSpecs}
        />

        <p className="mt-6 text-sm leading-relaxed text-secondary">
          {t(
            'Automatic checks cover only what this browser can read: file format, file size, photo shape, colour and DPI where the official rules use them. Other rules are listed below for you to check yourself.',
          )}
        </p>

        <PhotoSpecList docSpec={docSpec} docName={docName} methodId={methodId} />
      </div>
    </div>
  )
}

export default PhotoCheck
