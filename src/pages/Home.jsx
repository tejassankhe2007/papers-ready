import { useMemo, useState } from 'react'
import {
  CheckCircle2,
  ClipboardList,
  ListChecks,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { taskCatalog } from '../data/taskCatalog.js'
import TaskCard from '../components/TaskCard.jsx'
import { useLanguage } from '../i18n/useLanguage.js'

const steps = [
  {
    icon: ClipboardList,
    titleKey: 'home.step1Title',
    textKey: 'home.step1Text',
  },
  {
    icon: ListChecks,
    titleKey: 'home.step2Title',
    textKey: 'home.step2Text',
  },
  {
    icon: CheckCircle2,
    titleKey: 'home.step3Title',
    textKey: 'home.step3Text',
  },
]

function Home() {
  const { t } = useLanguage()
  const [query, setQuery] = useState('')
  const trimmed = query.trim().toLowerCase()

  const filteredTasks = useMemo(() => {
    if (!trimmed) return taskCatalog
    return taskCatalog.filter((task) =>
      [task.name, task.nameHi, task.description].some((value) =>
        value?.toLowerCase().includes(trimmed),
      ),
    )
  }, [trimmed])

  return (
    <>
      {/* Hero + search */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page py-10 sm:py-16">
          <div className="max-w-3xl">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary-light px-3 py-1 text-sm font-semibold text-primary">
              <Sparkles aria-hidden="true" className="h-4 w-4" />
              {t('home.badge')}
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight text-primary sm:text-5xl">
              {t('home.title')}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              {t('home.subtitle')}
            </p>

            <div className="mt-6">
              <label htmlFor="service-search" className="sr-only">
                {t('home.searchLabel')}
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('home.searchPlaceholder')}
                  className="min-h-touch w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t('home.clearSearch')}
                    className="absolute right-1 top-1/2 inline-flex min-h-touch min-w-touch -translate-y-1/2 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                  >
                    <X aria-hidden="true" className="h-5 w-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Task grid */}
      <section className="container-page py-10 sm:py-12" aria-labelledby="services-heading">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="services-heading"
              className="font-display text-2xl font-bold text-primary sm:text-3xl"
            >
              {t('home.servicesHeading')}
            </h2>
            <p className="mt-1 text-slate-600">
              {t('home.servicesSubtitle')}
            </p>
          </div>
          <p className="text-sm text-slate-500">
            {t('home.servicesCount', {
              count: filteredTasks.length,
              total: taskCatalog.length,
            })}
          </p>
        </div>

        {filteredTasks.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTasks.map((task) => (
              <li key={task.id}>
                <TaskCard task={task} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="font-semibold text-slate-800">
              {t('home.noResultsTitle', { query: query.trim() })}
            </p>
            <p className="mt-1 text-slate-600">{t('home.noResultsHint')}</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="btn-primary mt-4"
            >
              {t('home.clearSearch')}
            </button>
          </div>
        )}
      </section>

      {/* How it works */}
      <section className="border-t border-slate-200 bg-white" aria-labelledby="how-heading">
        <div className="container-page py-10 sm:py-12">
          <h2
            id="how-heading"
            className="font-display text-2xl font-bold text-primary sm:text-3xl"
          >
            {t('home.howHeading')}
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.titleKey} className="card">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-white"
                    >
                      {index + 1}
                    </span>
                    <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-3 font-semibold text-slate-900">
                    {t(step.titleKey)}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {t(step.textKey)}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>
    </>
  )
}

export default Home
