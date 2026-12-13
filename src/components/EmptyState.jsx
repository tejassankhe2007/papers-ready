import { SearchX } from 'lucide-react'

function EmptyState({
  icon: Icon = SearchX,
  title,
  description,
  action,
  className = '',
}) {
  return (
    <div
      className={`animate-pop rounded-card border border-dashed border-hairline-strong bg-surface px-6 py-12 text-center shadow-sm [animation-duration:300ms] ${className}`}
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-box bg-surface-muted text-ink">
        <Icon aria-hidden="true" className="h-6 w-6" />
      </span>
      <h2 className="mt-4 font-display text-xl tracking-[-0.04em] text-ink">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-secondary">
          {description}
        </p>
      )}
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  )
}

export default EmptyState
