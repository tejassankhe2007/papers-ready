import { Link } from 'react-router-dom'
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react'
import { taskCatalog } from '../data/taskCatalog.js'
import { useLanguage } from '../i18n/useLanguage.js'

/**
 * Shown for a service that is in the catalogue but whose data is not verified
 * and complete yet. It is deliberately not a broken question flow: the page
 * explains the wait, links home, and points at the services that do work.
 */
function ComingSoon({ task }) {
  const { t, field } = useLanguage()
  const taskName = field(task, 'name')
  const taskDescription = field(task, 'description')
  const readyTasks = taskCatalog.filter((item) => item.available)

  return (
    <div className="container-page max-w-2xl py-10 sm:py-14">
      <div className="card text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent-light text-accent-dark">
          <Clock aria-hidden="true" className="h-7 w-7" />
        </span>
        <p className="mt-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
          {t('common.comingSoon')}
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold leading-tight text-primary sm:text-3xl">
          {t('comingSoon.title', { task: taskName })}
        </h1>
        <p className="mx-auto mt-3 max-w-md text-slate-600">
          {t('comingSoon.body', { task: taskName })}
        </p>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
          {taskDescription}
        </p>
        <Link to="/" className="btn-primary mt-6">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          {t('common.backHome')}
        </Link>
      </div>

      {readyTasks.length > 0 && (
        <section className="mt-8" aria-labelledby="ready-services-heading">
          <h2
            id="ready-services-heading"
            className="font-display text-lg font-bold text-primary"
          >
            {t('comingSoon.readyHeading')}
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {readyTasks.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/task/${item.id}`}
                  className="inline-flex min-h-touch items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary-light"
                >
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
                  {field(item, 'name')}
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
