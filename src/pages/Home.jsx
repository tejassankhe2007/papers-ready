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

const steps = [
  {
    icon: ClipboardList,
    title: 'Pick a service',
    text: 'Choose the government service you need.',
  },
  {
    icon: ListChecks,
    title: 'Answer a few questions',
    text: 'Tell us your situation in simple taps.',
  },
  {
    icon: CheckCircle2,
    title: 'Get your checklist',
    text: 'See exactly which documents to carry — and why.',
  },
]

function Home() {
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
              Official sources. No guesswork.
            </p>
            <h1 className="font-display text-3xl font-bold leading-tight text-primary sm:text-5xl">
              Stop getting rejected at the counter.
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600">
              Answer a few simple questions and get the exact document checklist
              for Indian government services — with official links and
              rejection tips.
            </p>

            <div className="mt-6">
              <label htmlFor="service-search" className="sr-only">
                Search for a service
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
                  placeholder="Search a service — e.g. Passport, PAN, Driving Licence"
                  className="min-h-touch w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-base text-slate-900 placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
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
              What do you need?
            </h2>
            <p className="mt-1 text-slate-600">
              Pick a service. More are added with every step.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            {filteredTasks.length} of {taskCatalog.length} services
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
              No services match “{query.trim()}”.
            </p>
            <p className="mt-1 text-slate-600">
              Try “Passport”, “PAN” or “Driving Licence”.
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="btn-primary mt-4"
            >
              Clear search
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
            How it works
          </h2>
          <ol className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li key={step.title} className="card">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-white"
                    >
                      {index + 1}
                    </span>
                    <Icon aria-hidden="true" className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="mt-3 font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {step.text}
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
