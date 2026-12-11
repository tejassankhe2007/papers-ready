import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardList,
  FileQuestion,
  RotateCcw,
} from 'lucide-react'
import tasks from '../data/tasks.json'
import { buildChecklist, calculateReadiness } from '../utils/buildChecklist.js'
import {
  buildChecklistStorageKey,
  clearCheckedIds,
  getBrowserStorage,
  readCheckedIds,
  writeCheckedIds,
} from '../utils/checklistStorage.js'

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
  const { checkedCount, totalCount, percent, isReady } = calculateReadiness(
    checkedIds,
    documents,
  )
  const checkedSet = useMemo(() => new Set(checkedIds), [checkedIds])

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

  return (
    <div className="container-page max-w-3xl py-8 sm:py-12">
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
          {documents.map((document) => {
            const isChecked = checkedSet.has(document.id)
            const whyId = `document-why-${document.id}`

            return (
              <li key={document.id}>
                <label
                  className={`flex min-h-touch cursor-pointer items-start gap-4 rounded-2xl border-2 p-4 transition-colors focus-within:ring-2 focus-within:ring-primary/40 focus-within:ring-offset-2 ${
                    isChecked
                      ? 'border-success bg-success-light/40'
                      : 'border-slate-200 bg-white hover:border-primary/50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleDocument(document.id)}
                    aria-label={document.name}
                    aria-describedby={whyId}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
                      isChecked
                        ? 'border-success bg-success text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isChecked && <Check className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-base font-semibold ${
                        isChecked ? 'text-success' : 'text-slate-900'
                      }`}
                    >
                      {document.name}
                    </span>
                    <span
                      id={whyId}
                      className="mt-1 block text-sm leading-relaxed text-slate-600"
                    >
                      {document.why}
                    </span>
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </section>

      <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={startOver}
          className="btn border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
        >
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          Start over
        </button>
        <p className="text-sm text-slate-500">
          Ticks are stored on this device only.
        </p>
      </div>
    </div>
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

  const allAnswered = task.questions.every((question) => answers[question.id])

  if (!allAnswered) {
    return <NoAnswers task={task} />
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
