import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react'
import { taskCatalog } from '../data/taskCatalog.js'
import { useLanguage } from '../language.js'

/**
 * Shown for a service that is in the catalogue but whose data is not verified
 * and complete yet. It is deliberately not a broken question flow: the page
 * explains the wait, links back, and points at the services that do work.
 */
function ComingSoon({ task }) {
  const { lang, t } = useLanguage()
  const taskName = lang === 'hi' ? (task.nameHi ?? task.name) : task.name
  const description =
    lang === 'hi' ? (task.descriptionHi ?? task.description) : task.description
  const readyTasks = taskCatalog.filter((item) => item.available)

  return (
    <div className="container-narrow py-10 sm:py-14">
      <div className="card text-center" data-reveal>
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-box bg-surface-muted text-ink">
          <Clock aria-hidden="true" className="h-7 w-7" />
        </span>
        <p className="mt-4 text-xs font-medium uppercase tracking-[0.08em] text-secondary">
          {t('Awaiting verification')}
        </p>
        <h1 className="mt-2 text-display-sm text-balance">
          {taskName} {t('is coming soon')}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-secondary">
          {t(
            'We are still checking the official rules and documents for this service. Until then, use a service that is ready.',
          )}
        </p>
        {description && (
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-secondary">
            {description}
          </p>
        )}
        <Link to="/services" className="btn-primary mt-6">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {t('See ready services')}
        </Link>
      </div>

      {readyTasks.length > 0 && (
        <section className="mt-8" aria-labelledby="ready-services-heading">
          <h2 id="ready-services-heading" className="text-title-lg">
            {t('Ready to use today')}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {readyTasks.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/task/${item.id}`}
                  className="badge-neutral transition-colors duration-200 ease-gsd hover:border-ink hover:text-ink"
                >
                  <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
                  {lang === 'hi' ? (item.nameHi ?? item.name) : item.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

export default ComingSoon
