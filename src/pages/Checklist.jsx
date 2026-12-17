import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  FileQuestion,
} from 'lucide-react'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import Callout from '../components/Callout.jsx'
import DocumentItem from '../components/DocumentItem.jsx'
import HelpPanel from '../components/HelpPanel.jsx'
import MobileSummaryBar from '../components/MobileSummaryBar.jsx'
import OfficeInfo from '../components/OfficeInfo.jsx'
import PrintChecklist from '../components/PrintChecklist.jsx'
import RejectionTips from '../components/RejectionTips.jsx'
import SummaryPanel from '../components/SummaryPanel.jsx'
import TrustPanel from '../components/TrustPanel.jsx'
import ComingSoon from './ComingSoon.jsx'
import { getCatalogTask } from '../data/taskCatalog.js'
import { getTaskData, isTaskComplete } from '../data/taskAvailability.js'
import { useLanguage } from '../language.js'
import { buildChecklist, calculateReadiness } from '../utils/buildChecklist.js'
import {
  buildChecklistStorageKey,
  clearCheckedIds,
  getBrowserStorage,
  readCheckedIds,
  writeCheckedIds,
} from '../utils/checklistStorage.js'
import { formatDate } from '../utils/format.js'
import { buildShareUrl, decodeSharePayload, validateAnswers } from '../utils/shareLink.js'

function Notice({ icon: Icon, title, description, children, action }) {
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-box bg-surface-muted text-ink">
        <Icon aria-hidden="true" className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-display-sm text-balance">{title}</h1>
      <p className="mt-2 max-w-md text-secondary">{description}</p>
      {children}
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

function UnknownTask() {
  return (
    <Notice
      icon={FileQuestion}
      title="We couldn't find that service"
      description="The link may be wrong, or this service is not available yet."
      action={
        <Link to="/services" className="btn-primary">
          Go to services
        </Link>
      }
    />
  )
}

function NoAnswers({ task }) {
  return (
    <Notice
      icon={ClipboardList}
      title="Answer a few questions first"
      description={`We need your answers for ${task.name} before we can build your checklist.`}
      action={
        <Link to={`/task/${task.id}/questions`} className="btn-primary">
          Start questions
        </Link>
      }
    />
  )
}

function InvalidAnswers({ task, questionIds }) {
  const questionLabels = questionIds
    .map((questionId) => task.questions.find((item) => item.id === questionId))
    .filter(Boolean)
    .map((question) => question.label)

  return (
    <Notice
      icon={AlertTriangle}
      title="This link has answers we can't use"
      description="Some answers are missing or are not one of the options for this service. The link may be incomplete, or an option may have changed since it was shared."
      action={
        <Link to={`/task/${task.id}/questions`} className="btn-primary">
          Answer the questions
        </Link>
      }
    >
      {questionLabels.length > 0 && (
        <div className="mt-5 w-full max-w-md text-left">
          <Callout variant="risk" title="Please check">
            <ul className="list-disc space-y-1 pl-4">
              {questionLabels.map((label) => (
                <li key={label}>{label}</li>
              ))}
            </ul>
          </Callout>
        </div>
      )}
    </Notice>
  )
}

function NoMatches({ task }) {
  return (
    <Notice
      icon={ClipboardList}
      title="No documents matched those answers"
      description={`Try changing your answers for ${task.name} and we'll rebuild the checklist.`}
      action={
        <Link to={`/task/${task.id}/questions`} className="btn-primary">
          Change answers
        </Link>
      }
    />
  )
}

const sectionLinks = [
  { href: '#documents', label: 'Documents' },
  { href: '#rejection-heading', label: 'Rejection risks' },
  { href: '#office-heading', label: 'Office and fees' },
  { href: '#trust-heading', label: 'Sources' },
]

function ChecklistView({ task, answers, documents, storageKey, sharedCheckedIds }) {
  const { lang, t } = useLanguage()
  const displayName =
    lang === 'hi' ? (task.nameHi ?? task.name) : task.name
  const navigate = useNavigate()
  const [state, setState] = useState(() => {
    const storage = getBrowserStorage()

    if (!storage) {
      return { checkedIds: [], storageWarning: true }
    }

    const validIds = documents.map((document) => document.id)
    if (sharedCheckedIds) return { checkedIds: sharedCheckedIds.filter((id) => validIds.includes(id)), storageWarning: false }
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
        checkedIds,
      ),
    [task, answers, checkedIds],
  )
  const verified = formatDate(task.lastVerified)
  const sourceUrl = task.sources?.[0]?.url ?? task.officialLink

  function toggleDocument(documentId) {
    const nextChecked = checkedSet.has(documentId)
      ? checkedIds.filter((savedId) => savedId !== documentId)
      : [...checkedIds, documentId]

    const saved = writeCheckedIds(getBrowserStorage(), storageKey, nextChecked)
    setState({ checkedIds: nextChecked, storageWarning: !saved })
  }

  function startOver() {
    clearCheckedIds(getBrowserStorage(), storageKey)
    navigate(`/task/${task.id}/questions`)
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
            status: 'Link copied to clipboard, including your ticks.',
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
          status: 'Link shared, including your ticks.',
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
      <div className="bg-page pb-28 print:hidden lg:pb-0">
        <section className="border-b border-hairline bg-surface print:hidden">
          <div className="container-page py-8 sm:py-10">
            <Breadcrumbs
              items={[
                { label: t('Home'), to: '/' },
                { label: t('Services'), to: '/services' },
                { label: displayName, to: `/task/${task.id}` },
                { label: t('Checklist') },
              ]}
            />

            <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <h1 className="animate-up-fast text-display-md text-balance">
                  {t('Your checklist for')} {displayName}
                </h1>
                {lang === 'en' && task.nameHi && (
                  <p
                    className="mt-2 font-devanagari text-base text-secondary"
                    lang="hi"
                  >
                    {task.nameHi}
                  </p>
                )}
              </div>

              <span className="badge-success animate-pop [animation-delay:150ms] [animation-duration:300ms]">
                <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                {verified ? `${t('Verified')} · ${verified}` : t('Not yet verified')}
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-secondary">
                {t('Your answers')}
              </span>
              {task.questions.map((question, index) => {
                const option = question.options.find(
                  (item) => item.value === answers[question.id],
                )

                if (!option) return null

                return (
                  <span
                    key={question.id}
                    title={question.label}
                    style={{ animationDelay: `${index * 30}ms` }}
                    className="badge-neutral animate-pop [animation-duration:300ms]"
                  >
                    {lang === 'hi'
                      ? (option.labelHi ?? option.label)
                      : option.label}
                  </span>
                )
              })}
              <Link
                to={`/task/${task.id}/questions`}
                className="link-quiet ml-1 text-sm"
              >
                {t('Change answers')}
              </Link>
            </div>
          </div>
        </section>

        <nav
          aria-label={t('Checklist sections')}
          className="sticky top-16 z-30 border-b border-hairline bg-surface/95 backdrop-blur print:hidden sm:static"
        >
          <div className="container-page flex items-center gap-1 overflow-x-auto py-1">
            {sectionLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-touch shrink-0 items-center rounded-pill px-3 text-sm tracking-[-0.02em] text-secondary transition-colors duration-300 ease-gsd hover:bg-surface-muted hover:text-ink"
              >
                {t(link.label)}
              </a>
            ))}
          </div>
        </nav>

        <div className="container-page grid gap-8 py-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-10">
          <div className="min-w-0 space-y-10">
            <section id="documents" aria-labelledby="documents-heading">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <h2
                  id="documents-heading"
                  className="text-display-sm text-balance"
                >
                  {t('Documents to carry')}
                </h2>
                <p className="text-sm font-medium text-secondary">
                  {checkedCount} / {totalCount} {t('ready')}
                </p>
              </div>

              {storageWarning && (
                <Callout
                  variant="risk"
                  title="Ticks may not be saved"
                  className="mt-4 animate-pop [animation-duration:300ms]"
                >
                  <p>
                    We couldn&apos;t load or save your ticks in this browser.
                    You can still use the checklist, but progress may be lost
                    when you refresh.
                  </p>
                </Callout>
              )}

              <ul className="mt-4 space-y-3">
                {documents.map((document, index) => (
                  <DocumentItem
                    key={document.id}
                    document={document}
                    isChecked={checkedSet.has(document.id)}
                    onToggle={toggleDocument}
                    sourceLabelByUrl={sourceLabelByUrl}
                    officialLink={task.officialLink}
                    index={index}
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
          </div>

          <aside className="checklist-aside">
            <SummaryPanel
              percent={percent}
              checkedCount={checkedCount}
              totalCount={totalCount}
              isReady={isReady}
              verified={verified}
              fee={task.fee}
              processing={task.processingTime}
              sourceUrl={sourceUrl}
              shareState={shareState}
              onShare={shareChecklist}
              onPrint={() => window.print()}
              onStartOver={startOver}
            />
          </aside>
        </div>
      </div>

      <MobileSummaryBar
        percent={percent}
        checkedCount={checkedCount}
        totalCount={totalCount}
        status={shareState.status}
        isError={shareState.isError}
        onShare={shareChecklist}
        onPrint={() => window.print()}
      />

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
  const encodedAnswers = searchParams.get('a')
  const encodedTicks = searchParams.get('c')
  const sharedAnswers = encodedAnswers ? decodeSharePayload(encodedAnswers) : null
  const sharedTicks = encodedTicks ? decodeSharePayload(encodedTicks) : null
  const malformedShare = (encodedAnswers && (!sharedAnswers || typeof sharedAnswers !== 'object' || Array.isArray(sharedAnswers))) || (encodedTicks && (!Array.isArray(sharedTicks)))

  const task = useMemo(() => getTaskData(id), [id])
  const catalogTask = useMemo(() => getCatalogTask(id), [id])
  const answers = useMemo(
    () => encodedAnswers ? (sharedAnswers ?? {}) : Object.fromEntries([...new URLSearchParams(queryString).entries()].filter(([key]) => !['s','c'].includes(key))),
    [queryString, encodedAnswers],
  )
  const documents = useMemo(
    () => (task ? buildChecklist(task, answers) : []),
    [task, answers],
  )
  const storageKey = useMemo(
    () => (task ? buildChecklistStorageKey(task, answers) : ''),
    [task, answers],
  )

  if (!catalogTask) {
    return <UnknownTask />
  }

  if (malformedShare || (searchParams.has('s') && searchParams.get('s') !== id)) {
    return <Notice icon={AlertTriangle} title="This shared checklist link is incomplete" description="We couldn't read its service, answers or ticks. Ask the sender for a fresh link." action={<Link to="/services" className="btn-primary">Browse services</Link>} />
  }

  if (!task || !isTaskComplete(task)) {
    return <ComingSoon task={catalogTask} />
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
      sharedCheckedIds={encodedTicks ? sharedTicks : null}
    />
  )
}

export default Checklist
