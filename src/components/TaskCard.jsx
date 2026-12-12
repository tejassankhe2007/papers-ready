import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function TaskCard({ task }) {
  const Icon = task.icon
  const { t, field, isHindi } = useLanguage()
  const taskName = field(task, 'name')
  const taskDescription = field(task, 'description')
  // Only mark the text as English when Hindi is active and this service has no
  // Hindi description to show instead.
  const descriptionLang = isHindi && !task.descriptionHi ? 'en' : undefined

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
          <Icon aria-hidden="true" className="h-6 w-6" />
        </span>
        {task.available ? (
          <ArrowRight
            aria-hidden="true"
            className="h-5 w-5 text-slate-400 transition-transform group-hover:translate-x-1"
          />
        ) : (
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
            <Clock aria-hidden="true" className="h-3.5 w-3.5" />
            {t('common.comingSoon')}
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
        {taskName}
      </h3>
      <p
        lang={descriptionLang}
        className="mt-1 text-sm leading-relaxed text-slate-600"
      >
        {taskDescription}
      </p>
    </>
  )

  if (!task.available) {
    return (
      <div aria-disabled="true" className="card h-full cursor-not-allowed opacity-75">
        {content}
      </div>
    )
  }

  return (
    <Link
      to={`/task/${task.id}`}
      className="card group flex h-full flex-col transition hover:border-primary hover:shadow-md"
    >
      {content}
    </Link>
  )
}

export default TaskCard
