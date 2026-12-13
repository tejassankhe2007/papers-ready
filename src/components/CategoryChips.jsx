/**
 * Category filter chips. Horizontally scrollable on small screens, wrapped
 * on larger ones. Each chip is a 44px target and exposes `aria-pressed`.
 */
function CategoryChips({ categories = [], value = '', onChange, total }) {
  const chips = [
    { value: '', label: 'All services', count: total },
    ...categories,
  ]

  return (
    <div
      role="group"
      aria-label="Filter by category"
      className="-mx-5 overflow-x-auto px-5 pb-1 sm:mx-0 sm:overflow-visible sm:px-0"
    >
      <div className="flex w-max items-center gap-2 sm:w-auto sm:flex-wrap">
        {chips.map((chip, index) => {
          const active = value === chip.value
          return (
            <button
              key={chip.value || 'all'}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(chip.value)}
              style={{ animationDelay: `${index * 40}ms` }}
              className={`inline-flex animate-pop min-h-touch items-center gap-2 whitespace-nowrap rounded-pill border px-4 text-sm tracking-[-0.02em] transition-colors duration-300 ease-gsd [animation-duration:300ms] ${
                active
                  ? 'border-ink bg-ink text-on-ink focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-page'
                  : 'border-hairline-strong bg-surface text-ink hover:border-ink hover:bg-ink hover:text-on-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full bg-lime transition-transform duration-base ease-gsd ${
                  active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
              />
              {chip.label}
              {typeof chip.count === 'number' && (
                <span
                  className={`text-xs ${
                    active ? 'text-on-ink-muted' : 'text-secondary'
                  }`}
                >
                  {chip.count}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default CategoryChips
