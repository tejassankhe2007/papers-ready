import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  GitPullRequest,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import tasks from '../data/tasks.json'
import { useLanguage } from '../language.js'
import { formatDate } from '../utils/format.js'

const issuesUrl = 'https://github.com/tejassankhe2007/papers-ready/issues/new'

function domainOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function StatusBadge({ pending }) {
  const { t } = useLanguage()
  return pending ? (
    <span className="badge-warn">
      <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
      {t('Needs a check')}
    </span>
  ) : (
    <span className="badge-success">
      <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
      {t('Verified')}
    </span>
  )
}

function SourceLink({ task, className = '' }) {
  const { t } = useLanguage()
  if (!task.officialLink) {
    return <span className="text-secondary">{t('Check the official site')}</span>
  }

  return (
    <a
      href={task.officialLink}
      target="_blank"
      rel="noreferrer"
      className={`link inline-flex items-start gap-1 ${className}`}
    >
      {domainOf(task.officialLink)}
      <ExternalLink
        aria-hidden="true"
        className="mt-1 h-3.5 w-3.5 shrink-0"
      />
    </a>
  )
}

function GapList({ gaps }) {
  const { t } = useLanguage()
  if (!Array.isArray(gaps) || gaps.length === 0) {
    return <span className="text-secondary">{t('None')}</span>
  }

  return (
    <ul className="space-y-1.5 text-xs leading-relaxed text-secondary">
      {gaps.map((gap) => (
        <li key={gap} className="flex gap-2">
          <span aria-hidden="true" className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-hairline-strong" />
          <span>{gap}</span>
        </li>
      ))}
    </ul>
  )
}

function VerifiedTime({ task }) {
  const { t } = useLanguage()
  const label = formatDate(task.lastVerified)
  if (!label) return <span className="text-secondary">{t('Not recorded')}</span>
  return <time dateTime={task.lastVerified}>{label}</time>
}

function Sources() {
  const { lang, t } = useLanguage()
  return (
    <div className="bg-page">
      <PageHeader
        title={t('Sources and verification')}
        description={t(
          'Every checklist is built from official government websites. The last verified date is the day we checked that service against its source.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('Sources') }]}
      />

      <section className="container-page py-10 sm:py-14" aria-labelledby="sources-heading">
        <h2 id="sources-heading" className="text-display-sm" data-reveal>
          {t('What we checked')}
        </h2>
        <p
          className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary"
          data-reveal
          style={{ '--d': '60ms' }}
        >
          {t(
            'A date is not a promise that the rules will not change. Anything still open is listed in the “Not yet verified” column, and the official website always takes priority.',
          )}
        </p>

        {/* Desktop table */}
        <div className="mt-6 hidden overflow-hidden rounded-card border border-hairline bg-surface shadow-sm lg:block">
          <table className="w-full table-fixed text-left text-sm">
            <caption className="sr-only">
              Official source and verification status for every service
            </caption>
            <thead className="bg-surface-muted text-xs text-secondary">
              <tr>
                <th scope="col" className="w-[16%] px-4 py-3 font-medium">{t('Service')}</th>
                <th scope="col" className="w-[17%] px-4 py-3 font-medium">
                  {t('Official source')}
                </th>
                <th scope="col" className="w-[13%] px-4 py-3 font-medium">
                  {t('Last verified')}
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  {t('Not yet verified')}
                </th>
                <th scope="col" className="w-[16%] px-4 py-3 font-medium">{t('Status')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {tasks.map((task, index) => {
                const gaps = Array.isArray(task.unverified) ? task.unverified : []
                return (
                  <tr
                    key={task.id}
                    data-reveal
                    style={{ '--d': `${Math.min(index, 7) * 25}ms` }}
                    className="align-top transition-colors duration-150 hover:bg-surface-muted even:bg-page/50"
                  >
                    <th scope="row" className="px-4 py-4 font-normal">
                      <Link
                        to={`/task/${task.id}`}
                        className="link font-display text-base text-ink"
                      >
                        {lang === 'hi' ? (task.nameHi ?? task.name) : task.name}
                      </Link>
                    </th>
                    <td className="px-4 py-4">
                      <SourceLink task={task} />
                    </td>
                    <td className="px-4 py-4 text-secondary">
                      <VerifiedTime task={task} />
                    </td>
                    <td className="px-4 py-4">
                      <GapList gaps={gaps} />
                    </td>
                    <td className="px-4 py-4">
                      <StatusBadge pending={gaps.length > 0} />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        {/* Mobile and tablet cards */}
        <ul className="mt-6 space-y-4 lg:hidden">
          {tasks.map((task, index) => {
            const gaps = Array.isArray(task.unverified) ? task.unverified : []
            return (
              <li
                key={task.id}
                data-reveal
                style={{ '--d': `${Math.min(index, 7) * 25}ms` }}
                className="rounded-card border border-hairline bg-surface p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <Link
                    to={`/task/${task.id}`}
                    className="link font-display text-lg text-ink"
                  >
                    {lang === 'hi' ? (task.nameHi ?? task.name) : task.name}
                  </Link>
                  <StatusBadge pending={gaps.length > 0} />
                </div>

                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-secondary">{t('Official source')}</dt>
                    <dd className="mt-1">
                      <SourceLink task={task} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-secondary">{t('Last verified')}</dt>
                    <dd className="mt-1 text-ink">
                      <VerifiedTime task={task} />
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-secondary">{t('Not yet verified')}</dt>
                    <dd className="mt-1">
                      <GapList gaps={gaps} />
                    </dd>
                  </div>
                </dl>
              </li>
            )
          })}
        </ul>

        <p className="mt-6 flex items-start gap-2 text-sm leading-relaxed text-secondary" data-reveal>
          <GitPullRequest
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-ink"
          />
          <span>
            {t('Spotted a mistake?')}{' '}
            <a
              href={issuesUrl}
              target="_blank"
              rel="noreferrer"
              className="link"
            >
              {t('Open an issue on GitHub')}
            </a>{' '}
            {t('with the service name and the page you checked.')}
          </span>
        </p>
      </section>
    </div>
  )
}

export default Sources
