import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileQuestion,
  Info,
  ListChecks,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import Callout from '../components/Callout.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { getCatalogTask } from '../data/taskCatalog.js'
import { getTaskData, isTaskComplete } from '../data/taskAvailability.js'
import { useLanguage } from '../language.js'
import { factText, formatDate } from '../utils/format.js'

function UnavailableTask({ found }) {
  return (
    <div className="container-page flex flex-col items-center py-20 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-box bg-surface-muted text-ink">
        <FileQuestion aria-hidden="true" className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-display-sm text-balance">
        {found ? 'This service is not ready yet' : "We couldn't find that service"}
      </h1>
      <p className="mt-2 max-w-md text-secondary">
        {found
          ? 'The checklist for this service is still being verified. Choose another service to continue.'
          : 'The link may be wrong, or this service is not available yet.'}
      </p>
      <Link to="/services" className="btn-primary mt-6">
        Go to services
      </Link>
    </div>
  )
}

function FactRow({ label, value, index = 0 }) {
  if (!value) return null

  return (
    <div data-reveal style={{ '--d': `${index * 40}ms` }}>
      <dt className="text-xs text-muted">{label}</dt>
      <dd className="mt-1 text-sm leading-relaxed text-secondary">{value}</dd>
    </div>
  )
}

function TaskOverview() {
  const { lang, t } = useLanguage()
  const { id } = useParams()
  const task = getTaskData(id)
  const catalogTask = getCatalogTask(id)

  if (!catalogTask || !task || !isTaskComplete(task)) {
    return (
      <div className="bg-page">
        <UnavailableTask found={Boolean(catalogTask)} />
      </div>
    )
  }

  const verified = formatDate(task.lastVerified)
  const displayName = lang === 'hi' ? (task.nameHi ?? task.name) : task.name
  const sourceUrl = task.sources?.[0]?.url ?? task.officialLink
  const questionCount = task.questions.length
  const rejectionTips = Array.isArray(task.rejectionTips) ? task.rejectionTips : []
  const gaps = Array.isArray(task.unverified) ? task.unverified : []
  const startPath = `/task/${task.id}/questions`

  return (
    <div className="bg-page pb-24 lg:pb-0">
      <PageHeader
        title={displayName}
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('Services'), to: '/services' },
          { label: displayName },
        ]}
      >
        <div className="flex flex-col items-start gap-2 lg:items-end">
          {lang === 'en' && (
            <p className="font-devanagari text-base text-secondary" lang="hi">
              {task.nameHi}
            </p>
          )}
          {gaps.length > 0 ? (
            <span className="badge-warn animate-pop [animation-delay:150ms] [animation-duration:300ms]">
              <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
              {t('Needs a check')} {verified ? `· ${verified}` : ''}
            </span>
          ) : (
            <span className="badge-success animate-pop [animation-delay:150ms] [animation-duration:300ms]">
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
              {t('Verified')} {verified ? `· ${verified}` : ''}
            </span>
          )}
        </div>
      </PageHeader>

      <section className="container-page grid gap-6 py-10 sm:py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-8">
        <div className="order-2 space-y-6 lg:order-1">
          <div className="card" data-reveal>
            <h2 className="font-display text-xl tracking-[-0.04em]">
              Before you start
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              This check takes about two minutes and asks {questionCount}{' '}
              questions about your situation. It builds the document list for{' '}
              {task.name} and shows what to do when a document is missing.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-secondary">
              You do not need an account, and nothing is sent to a server. Have
              your answers ready about the application type, the applicant and
              the documents you already hold.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 text-xs text-muted">
              <ListChecks aria-hidden="true" className="h-4 w-4" />
              {questionCount} questions · about 2 minutes
            </p>
          </div>

          {rejectionTips.length > 0 && (
            <div className="card" data-reveal style={{ '--d': '100ms' }}>
              <div className="flex items-center gap-2">
                <AlertTriangle aria-hidden="true" className="h-5 w-5 text-risk" />
                <h2 className="font-display text-xl tracking-[-0.04em]">
                  Common reasons for rejection
                </h2>
              </div>
              <ul className="mt-4 space-y-3">
                {rejectionTips.slice(0, 2).map((tip, index) => (
                  <li
                    key={tip.title}
                    data-reveal
                    style={{ '--d': `${150 + index * 50}ms` }}
                    className="border-l-2 border-risk/60 pl-3 text-sm leading-relaxed text-secondary"
                  >
                    {tip.title}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-muted">
                Your checklist includes how to fix each one.
              </p>
            </div>
          )}

          <div data-reveal style={{ '--d': '80ms' }}>
            <h2 className="font-display text-xl tracking-[-0.04em]">
              What is not covered
            </h2>
            {gaps.length > 0 ? (
              <Callout variant="info" className="mt-3">
                <ul className="list-disc space-y-2 pl-4">
                  {gaps.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <p className="mt-3">
                  Check the official site for anything not listed in your
                  checklist.
                </p>
              </Callout>
            ) : (
              <Callout variant="info" className="mt-3">
                Rules can vary by state and office. Check the official site
                before you visit.
              </Callout>
            )}
          </div>
        </div>

        <aside
          className="order-1 lg:order-2 lg:sticky lg:top-24 lg:self-start"
          data-reveal
        >
          <div className="card">
            <h2 className="font-display text-xl tracking-[-0.04em]">Key facts</h2>
            <dl className="mt-4 space-y-4">
              <FactRow label="Where to apply" value={task.whereToApply} index={0} />
              <FactRow label="Fee" value={factText(task.fee)} index={1} />
              <FactRow
                label="Processing time"
                value={factText(task.processingTime)}
                index={2}
              />
              {task.officialLink && (
                <div data-reveal style={{ '--d': '120ms' }}>
                  <dt className="text-xs text-muted">Official website</dt>
                  <dd className="mt-1">
                    <a
                      href={task.officialLink}
                      target="_blank"
                      rel="noreferrer"
                      className="link inline-flex items-center gap-1.5 text-sm"
                    >
                      Open official site
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-hairline pt-3 text-xs text-muted">
              <span>Last verified {verified ?? 'not yet verified'}</span>
              {sourceUrl && (
                <a
                  href={sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet"
                >
                  Source
                </a>
              )}
            </div>

            <Link
              to={startPath}
              className="btn-primary group mt-4 hidden w-full lg:inline-flex"
            >
              Start document check
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <p className="mt-3 hidden items-start gap-2 text-xs leading-relaxed text-muted lg:flex">
              <Info aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              Guidance only. Confirm the fee and timeline on the official site.
            </p>
          </div>
        </aside>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-40 animate-slide-up border-t border-hairline bg-surface/95 px-5 py-3 backdrop-blur-xl lg:hidden print:hidden">
        <Link to={startPath} className="btn-primary group w-full">
          Start document check
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  )
}

export default TaskOverview
