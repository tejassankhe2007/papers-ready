import { useMemo } from 'react'
import { Search, X } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import CategoryChips from '../components/CategoryChips.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PageHeader from '../components/PageHeader.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { serviceCategories, taskCatalog } from '../data/taskCatalog.js'

const categoryValues = new Set(serviceCategories.map((category) => category.value))

function Services() {
  const [searchParams, setSearchParams] = useSearchParams()

  const query = searchParams.get('q') ?? ''
  const rawCategory = searchParams.get('category') ?? ''
  const category = categoryValues.has(rawCategory) ? rawCategory : ''
  const availableOnly = searchParams.get('available') === '1'

  function setParam(key, value) {
    setSearchParams(
      (previous) => {
        const next = new URLSearchParams(previous)
        if (value) next.set(key, value)
        else next.delete(key)
        return next
      },
      { replace: true },
    )
  }

  const categories = useMemo(
    () =>
      serviceCategories
        .map((item) => ({
          ...item,
          count: taskCatalog.filter((task) => task.category === item.value).length,
        }))
        .filter((item) => item.count > 0),
    [],
  )

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()

    return taskCatalog.filter((task) => {
      if (availableOnly && !task.available) return false
      if (category && task.category !== category) return false
      if (!term) return true

      return [
        task.name,
        task.nameHi,
        task.description,
        task.summary,
        task.categoryLabel,
      ].some((value) => value?.toLowerCase().includes(term))
    })
  }, [query, category, availableOnly])

  const hasFilters = Boolean(query.trim() || category || availableOnly)

  function clearFilters() {
    setSearchParams({}, { replace: true })
  }

  return (
    <div className="bg-page">
      <PageHeader
        title="Services"
        description="Pick a government service to see the exact documents you need."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      <section className="container-page py-10 sm:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="w-full max-w-xl">
            <label htmlFor="services-search" className="sr-only">
              Search services
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
              />
              <input
                id="services-search"
                type="search"
                value={query}
                onChange={(event) => setParam('q', event.target.value)}
                placeholder="Search a service"
                className="input pl-12 pr-12"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setParam('q', '')}
                  aria-label="Clear search"
                  className="absolute right-1.5 top-1/2 inline-flex min-h-touch min-w-touch -translate-y-1/2 animate-pop items-center justify-center rounded-pill text-secondary transition-colors duration-300 ease-gsd [animation-duration:200ms] hover:bg-surface-muted hover:text-ink"
                >
                  <X aria-hidden="true" className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          <button
            type="button"
            aria-pressed={availableOnly}
            onClick={() => setParam('available', availableOnly ? '' : '1')}
            className={`inline-flex min-h-touch w-fit items-center gap-3 rounded-field border px-4 text-sm tracking-[-0.02em] transition-colors duration-300 ease-gsd ${
              availableOnly
                ? 'border-ink bg-ink text-on-ink'
                : 'border-hairline-strong bg-surface text-ink hover:border-ink'
            }`}
          >
            <span
              aria-hidden="true"
              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-pill transition-colors duration-[250ms] ease-gsd ${
                availableOnly ? 'bg-ink-high' : 'bg-hairline-strong'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full transition-transform duration-[250ms] ease-gsd ${
                  availableOnly
                    ? 'translate-x-[22px] bg-lime'
                    : 'translate-x-0.5 bg-surface'
                }`}
              />
            </span>
            Available now
          </button>
        </div>

        <div className="mt-5">
          <CategoryChips
            categories={categories}
            value={category}
            onChange={(next) => setParam('category', next)}
            total={taskCatalog.length}
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <p
            key={`${results.length}-${query}-${category}-${availableOnly}`}
            className="animate-fade-in text-sm text-secondary [animation-duration:150ms]"
            aria-live="polite"
          >
            {results.length} of {taskCatalog.length} services
            {availableOnly ? ' · available now' : ''}
          </p>
          {hasFilters && results.length > 0 && (
            <button
              type="button"
              onClick={clearFilters}
              className="link-quiet text-sm"
            >
              Clear filters
            </button>
          )}
        </div>

        {results.length > 0 ? (
          <ul
            key={`${query}-${category}-${availableOnly}`}
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {results.map((task, index) => (
              <li
                key={task.id}
                className="animate-up-fast"
                style={{ animationDelay: `${Math.min(index, 8) * 30}ms` }}
              >
                <TaskCard task={task} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            className="mt-6"
            title={
              query.trim()
                ? `No service matches “${query.trim()}”`
                : 'No service matches these filters'
            }
            description="Try a different word, another category, or clear the filters to see every service."
            action={
              <button type="button" onClick={clearFilters} className="btn-secondary">
                Clear filters
              </button>
            }
          />
        )}
      </section>
    </div>
  )
}

export default Services
