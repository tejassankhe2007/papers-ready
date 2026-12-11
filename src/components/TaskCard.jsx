import { Link } from 'react-router-dom'
import { ArrowRight, Clock } from 'lucide-react'

function TaskCard({ task }) {
  const Icon = task.icon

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
            Coming soon
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
        {task.name}
      </h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        {task.description}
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
