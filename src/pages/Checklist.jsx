import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ClipboardList,
  FileQuestion,
  Printer,
  RotateCcw,
  Share2,
} from 'lucide-react'
import DocumentItem from '../components/DocumentItem.jsx'
import HelpPanel from '../components/HelpPanel.jsx'
import OfficeInfo from '../components/OfficeInfo.jsx'
import PrintChecklist from '../components/PrintChecklist.jsx'
import RejectionTips from '../components/RejectionTips.jsx'
import TrustPanel from '../components/TrustPanel.jsx'
import tasks from '../data/tasks.json'
import { buildChecklist, calculateReadiness } from '../utils/buildChecklist.js'
import {
  buildChecklistStorageKey,
  clearCheckedIds,
  getBrowserStorage,
  readCheckedIds,
  writeCheckedIds,
} from '../utils/checklistStorage.js'
import { buildShareUrl, validateAnswers } from '../utils/shareLink.js'

function UnknownTask() {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <FileQuestion aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        We couldn&apos;t find that service
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        The link may be wrong, or this service is not available yet.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Back to home
      </Link>
    </div>
  )
}

function NoAnswers({ task }) {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <ClipboardList aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        Answer a few questions first
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        We need your answers for {task.name} before we can build your checklist.
      </p>
      <Link to={`/task/${task.id}`} className="btn-primary mt-6">
        Start questions
      </Link>
    </div>
  )
}

function InvalidAnswers({ task, questionIds }) {
  const questionLabels = questionIds
    .map((questionId) => task.questions.find((item) => item.id === questionId))
    .filter(Boolean)
    .map((question) => question.label)

  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <AlertTriangle aria-hidden="true" className="h-12 w-12 text-accent-dark" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        This link has answers we can&apos;t use
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        Some answers are missing or are not one of the options for this service.
        The link may be incomplete, or an option may have changed since it was
        shared. Answer the questions again and we&apos;ll rebuild the checklist.
      </p>
      {questionLabels.length > 0 && (
        <div className="mt-4 max-w-md rounded-xl border border-amber-200 bg-amber-50 p-4 text-left text-sm text-amber-900">
          <p className="font-semibold">Please check:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {questionLabels.map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
      )}
      <Link to={`/task/${task.id}`} className="btn-primary mt-6">
        Answer the questions
      </Link>
    </div>
  )
}

function NoMatches({ task }) {
  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <ClipboardList aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        No documents matched those answers
      </h1>
      <p className="mt-3 max-w-md text-slate-600">
        Try changing your answers for {task.name} and we&apos;ll rebuild the
        checklist.
      </p>
      <Link to={`/task/${task.id}`} className="btn-primary mt-6">
        Change answers
      </Link>
    </div>
  )
}

function ChecklistView({ task, answers, documents, storageKey }) {
  const navigate = useNavigate()
  const [state, setState] = useState(() => {
    const storage = getBrowserStorage()

    if (!storage) {
      return { checkedIds: [], storageWarning: true }
    }

    const validIds = documents.map((document) => document.id)
    const result = readCheckedIds(storage, storageKey, validIds)
    return { checkedIds: result.ids, storageWarning: !result.ok }
  })

  const { checkedIds, storageWarning } = state
  const [shareState, setShareState] = useState({
    status: '',
    manualUrl: '',
    isError: false,
  })
  const { checkedCount, totalCount, percent, isReady } = calculateReadiness(
    checkedIds,
    documents,
  )
  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds])
  const sourceLabelByUrl = useMemo(
    () =>
      new Map(
        (Array.isArray(task.sources) ? task.sources : []).map((source) => [
          source.url,
          source.label,
        ]),
      ),
    [task.sources],
  )
  const shareUrl = useMemo(
    () =>
      buildShareUrl(
        task,
        answers,
        typeof window === 'undefined' ? '' : window.location.origin,
      ),
    [task, answers],
  )

  function toggleDocument(documentId) {
    const nextChecked = checkedSet.has(documentId)
      ? checkedIds.filter((savedId) => savedId !== documentId)
      : [...checkedIds, documentId]

    const saved = writeCheckedIds(getBrowserStorage(), storageKey, nextChecked)
    setState({ checkedIds: nextChecked, storageWarning: !saved })
  }

  function startOver() {
    clearCheckedIds(getBrowserStorage(), storageKey)
    navigate(`/task/${task.id}`)
  }

  async function copyShareLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl)
        return true
      }
    } catch {
      // The Clipboard API can be blocked; try the older fallback below.
    }

    const field = document.createElement('textarea')
    field.value = shareUrl
    field.setAttribute('readonly', '')
    field.style.position = 'fixed'
    field.style.top = '0'
    field.style.left = '-9999px'

    try {
      document.body.appendChild(field)
      field.focus()
      field.select()
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      field.remove()
    }
  }

  function reportCopyResult(copied) {
    setShareState(
      copied
        ? {
            status: 'Link copied to clipboard. Ticks are not included.',
            manualUrl: '',
            isError: false,
          }
        : {
            status: 'Could not copy automatically. Copy the link below.',
            manualUrl: shareUrl,
            isError: true,
          },
    )
  }

  async function shareChecklist() {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${task.name} checklist — Papers Ready`,
          text: `${task.name} document checklist from Papers Ready.`,
          url: shareUrl,
        })
        setShareState({
          status: 'Link shared. Ticks are not included.',
          manualUrl: '',
          isError: false,
        })
        return
      } catch (error) {
        if (error?.name === 'AbortError') return
      }
    }

    reportCopyResult(await copyShareLink())
  }

  return (
    <>
      <div className="container-page max-w-3xl py-8 sm:py-12 print:hidden">
        <Link
          to="/"
          className="inline-flex min-h-touch items-center gap-2 rounded-lg px-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-primary"
        >
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back to home
        </Link>

        <div className="mt-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {task.name}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-primary sm:text-3xl">
            Your document checklist
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Tick each document you already have. Your ticks are saved only in this
            browser.
          </p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Your answers">
          {task.questions.map((question) => {
            const option = question.options.find(
              (item) => item.value === answers[question.id],
            )

            if (!option) return null

            return (
              <li
                key={question.id}
                title={question.label}
                className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 ring-1 ring-slate-200"
              >
                {option.label}
              </li>
            )
          })}
        </ul>

        <section className="card mt-6" aria-labelledby="readiness-heading">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                id="readiness-heading"
                className="font-display text-lg font-bold text-primary"
              >
                Your readiness
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                <span aria-live="polite" className="font-semibold text-slate-900">
                  {percent}% ready
                </span>
                {' · '}
                {checkedCount} of {totalCount} documents ticked
              </p>
            </div>

            {isReady && (
              <span className="inline-flex min-h-touch items-center gap-2 rounded-full bg-success-light px-4 py-2 text-sm font-bold text-success">
                <CheckCircle2 aria-hidden="true" className="h-5 w-5" />
                Ready to go
              </span>
            )}
          </div>

          <div
            className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-valuetext={`${percent}% ready`}
            aria-label="Checklist readiness"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 motion-reduce:transition-none ${
                isReady ? 'bg-success' : 'bg-primary'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </section>

        {storageWarning && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
          >
            <AlertTriangle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <p>
              We couldn&apos;t load or save your ticks in this browser. You can
              still use the checklist, but progress may be lost when you refresh.
            </p>
          </div>
        )}

        <section className="mt-8" aria-labelledby="documents-heading">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              id="documents-heading"
              className="font-display text-xl font-bold text-primary"
            >
              Documents to carry
            </h2>
            <p className="text-sm font-semibold text-slate-600">
              {checkedCount} of {totalCount} ready
            </p>
          </div>

          <ul className="mt-4 space-y-3">
            {documents.map((document) => (
              <DocumentItem
                key={document.id}
                document={document}
                isChecked={checkedSet.has(document.id)}
                onToggle={toggleDocument}
                sourceLabelByUrl={sourceLabelByUrl}
                officialLink={task.officialLink}
              />
            ))}
          </ul>
        </section>

        <RejectionTips
          tips={task.rejectionTips}
          sourceLabelByUrl={sourceLabelByUrl}
          officialLink={task.officialLink}
        />

        <OfficeInfo task={task} sourceLabelByUrl={sourceLabelByUrl} />

        <HelpPanel task={task} />

        <TrustPanel task={task} />

        <div className="mt-8 border-t border-slate-200 pt-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <button
              type="button"
              onClick={shareChecklist}
              className="btn-primary"
            >
              <Share2 aria-hidden="true" className="h-4 w-4" />
              Share checklist
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              <Printer aria-hidden="true" className="h-4 w-4" />
              Print / Save as PDF
            </button>
            <button
              type="button"
              onClick={startOver}
              className="btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Start over
            </button>
          </div>
          <p className="mt-3 text-sm text-slate-500">
            The link contains only your answers, never personal documents.
            Ticks stay on this device.
          </p>
          {shareState.status && (
            <p
              role="status"
              aria-live="polite"
              className={`mt-2 text-sm font-semibold ${
                shareState.isError ? 'text-amber-800' : 'text-success'
              }`}
            >
              {shareState.status}
            </p>
          )}
          {shareState.manualUrl && (
            <div className="mt-2">
              <label
                htmlFor="share-link"
                className="text-sm font-semibold text-slate-700"
              >
                Share link
              </label>
              <input
                id="share-link"
                readOnly
                value={shareState.manualUrl}
                onFocus={(event) => event.currentTarget.select()}
                onClick={(event) => event.currentTarget.select()}
                className="mt-1 min-h-touch w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-800"
              />
            </div>
          )}
        </div>
      </div>
      <PrintChecklist
        task={task}
        answers={answers}
        documents={documents}
        checkedIds={checkedIds}
        percent={percent}
        checkedCount={checkedCount}
        totalCount={totalCount}
        isReady={isReady}
      />
    </>
  )
}

function Checklist() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const queryString = searchParams.toString()

  const task = useMemo(() => tasks.find((item) => item.id === id), [id])
  const answers = useMemo(
    () => Object.fromEntries(new URLSearchParams(queryString).entries()),
    [queryString],
  )
  const documents = useMemo(
    () => (task ? buildChecklist(task, answers) : []),
    [task, answers],
  )
  const storageKey = useMemo(
    () => (task ? buildChecklistStorageKey(task, answers) : ''),
    [task, answers],
  )

  if (!task || !Array.isArray(task.questions) || task.questions.length === 0) {
    return <UnknownTask />
  }

  const validation = validateAnswers(task, answers)

  if (validation.missing.length > 0 && validation.invalid.length === 0) {
    return <NoAnswers task={task} />
  }

  if (!validation.isValid) {
    return (
      <InvalidAnswers
        task={task}
        questionIds={[...validation.missing, ...validation.invalid]}
      />
    )
  }

  if (documents.length === 0) {
    return <NoMatches task={task} />
  }

  // A new answer set gets a fresh component, so its ticks load directly from
  // its own localStorage key without mixing with another answer set.
  return (
    <ChecklistView
      key={storageKey}
      task={task}
      answers={answers}
      documents={documents}
      storageKey={storageKey}
    />
  )
}

export default Checklist
