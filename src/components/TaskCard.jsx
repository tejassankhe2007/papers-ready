import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../language.js'
import { formatDate } from '../utils/format.js'

function TaskCard({ task }) {
  const { lang, t } = useLanguage()
  const Icon = task.icon
  const verified = formatDate(task.lastVerified)
  const displayName = lang === 'hi' ? (task.nameHi ?? task.name) : task.name
  const description =
    lang === 'hi' ? (task.descriptionHi ?? task.description) : task.description

  if (!task.available) {
    return (
      <div
        aria-disabled="true"
        className="flex h-full cursor-not-allowed flex-col rounded-card border border-dashed border-hairline bg-surface-muted p-[22px] text-secondary"
      >
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-box bg-surface text-muted">
            <Icon aria-hidden="true" className="h-6 w-6" />
          </span>
          <span className="badge-neutral">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            {t('Coming soon')}
          </span>
        </div>

        <div className="mt-5 flex-1">
          <h3 className="font-display text-xl tracking-[-0.04em] text-secondary">
            {displayName}
          </h3>
          {lang === 'en' && (
            <p className="mt-0.5 font-devanagari text-sm text-secondary" lang="hi">
              {task.nameHi}
            </p>
          )}
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary">
            {task.summary ?? description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-3">
          <p className="text-xs text-muted">{t('Awaiting verification')}</p>
        </div>
      </div>
    )
  }

  return (
    <Link
      to={`/task/${task.id}`}
      className="group flex h-full flex-col rounded-card border border-hairline bg-surface p-[22px] text-ink shadow-sm transition-all duration-card ease-gsd hover:border-ink hover:bg-ink hover:shadow-lift focus-visible:border-ink focus-visible:bg-ink focus-visible:shadow-lift focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-page"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-box bg-surface-muted text-ink transition-all duration-card ease-gsd group-hover:-rotate-12 group-hover:bg-lime group-focus-visible:-rotate-12 group-focus-visible:bg-lime">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
        <span className="badge-success">
          <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
          {t('Verified')}
        </span>
      </div>

      <div className="mt-5 flex-1">
        <h3 className="font-display text-xl tracking-[-0.04em] text-ink transition-colors duration-300 ease-gsd group-hover:text-on-ink group-focus-visible:text-on-ink">
          {displayName}
        </h3>
        {lang === 'en' && (
          <p
            className="mt-0.5 font-devanagari text-sm text-secondary transition-colors duration-300 ease-gsd group-hover:text-on-ink-muted group-focus-visible:text-on-ink-muted"
            lang="hi"
          >
            {task.nameHi}
          </p>
        )}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-secondary transition-colors duration-300 ease-gsd group-hover:text-on-ink-muted group-focus-visible:text-on-ink-muted">
          {task.summary ?? description}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-hairline pt-3 transition-colors duration-300 ease-gsd group-hover:border-on-ink/20 group-focus-visible:border-on-ink/20">
        <p className="text-xs text-muted transition-colors duration-300 ease-gsd group-hover:text-on-ink-muted group-focus-visible:text-on-ink-muted">
          {verified ? `${t('Last verified')} ${verified}` : t('Awaiting verification')}
        </p>
        <ArrowUpRight
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-ink transition-all duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5 group-focus-visible:text-lime"
        />
      </div>
    </Link>
  )
}

export default TaskCard
