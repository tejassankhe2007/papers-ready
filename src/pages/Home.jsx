import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileWarning,
  ListChecks,
  Printer,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import SampleChecklist from '../components/SampleChecklist.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import TaskCard from '../components/TaskCard.jsx'
import { popularTasks, taskCatalog } from '../data/taskCatalog.js'
import { useLanguage } from '../language.js'

const quickServices = ['passport', 'driving-licence', 'pan', 'aadhaar-update']
  .map((id) => taskCatalog.find((task) => task.id === id && task.available))
  .filter(Boolean)

const steps = [
  {
    icon: ClipboardList,
    title: 'Choose a service',
    text: 'Pick the government service you are preparing for.',
  },
  {
    icon: ListChecks,
    title: 'Answer a few questions',
    text: 'Tell us your situation with simple, one-tap answers.',
  },
  {
    icon: CheckCircle2,
    title: 'Get your checklist',
    text: 'See exactly which documents to carry, why each one matters and what to do if it is missing.',
  },
]

const benefits = [
  {
    icon: ShieldCheck,
    title: 'Source link on every item',
    text: 'Each requirement points to the official government page it came from.',
  },
  {
    icon: CalendarCheck,
    title: 'Last verified date',
    text: 'Every checklist shows the date we last checked the rules.',
  },
  {
    icon: FileWarning,
    title: 'If a document is missing',
    text: 'Accepted alternatives and common rejection reasons, in plain language.',
  },
  {
    icon: Printer,
    title: 'Printable and shareable',
    text: 'Print a compact PDF or share the checklist as a link. No account needed.',
  },
]

function Home() {
  const { lang, t } = useLanguage()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const popular = useMemo(() => popularTasks, [])

  function handleSearch(event) {
    event.preventDefault()
    const trimmed = query.trim()
    navigate(trimmed ? `/services?q=${encodeURIComponent(trimmed)}` : '/services')
  }

  return (
    <>
      {/* Hero */}
      <section className="on-dark relative isolate -mt-16 overflow-hidden border-b border-ink-deep bg-ink text-on-ink">
        <picture aria-hidden="true" className="absolute inset-0 -z-10 block">
          <source media="(min-width: 1024px)" srcSet="/hero/office-desktop.jpg" />
          <img
            src="/hero/office-mobile.jpg"
            alt=""
            className="h-full w-full object-cover object-[64%_50%] lg:h-auto lg:object-center"
            fetchPriority="high"
          />
        </picture>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/55 via-ink/50 to-ink/92 md:bg-gradient-to-r md:from-ink/85 md:via-ink/45 md:to-ink/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-ink via-ink/60 to-transparent"
        />

        <div className="container-page grid items-start gap-10 pb-12 pt-24 sm:pb-16 sm:pt-28 lg:min-h-[56.28vw] lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12 lg:pb-16 lg:pt-28 xl:grid-cols-[minmax(0,1fr)_400px]">
          <div>
            <p className="badge-on-ink" data-reveal style={{ '--d': '0ms' }}>
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-lime" />
              {t('Official sources only')}
            </p>

            <h1
              className="line-mask mt-4 max-w-[24ch] text-display-md text-balance text-on-ink"
              style={{ '--d': '0ms' }}
            >
              <span>{t('Know which documents to carry before you go to the office.')}</span>
            </h1>

            <p
              className="mt-4 max-w-xl text-base leading-relaxed text-on-ink-muted sm:text-lg"
              data-reveal
              style={{ '--d': '160ms' }}
            >
              {t(
                'Answer a few questions and get your checklist, with official sources and the date we last checked them.',
              )}
            </p>

            <form
              onSubmit={handleSearch}
              className="mt-6 max-w-xl"
              role="search"
              data-reveal
              style={{ '--d': '260ms' }}
            >
              <label htmlFor="service-search" className="sr-only">
                {t('Find a service')}
              </label>
              <div className="relative">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                />
                <input
                  id="service-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t(
                    'Search a service — Passport, PAN, Driving Licence',
                  )}
                  className="input py-4 pl-12 pr-14 text-base"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t('Clear search')}
                    className="absolute right-1.5 top-1/2 inline-flex min-h-touch min-w-touch -translate-y-1/2 animate-pop items-center justify-center rounded-pill text-secondary transition-colors duration-300 ease-gsd [animation-duration:200ms] hover:bg-surface-muted hover:text-ink"
                  >
                    <X aria-hidden="true" className="h-5 w-5" />
                  </button>
                )}
              </div>
            </form>

            <div
              className="mt-5 flex flex-wrap items-center gap-2"
              data-reveal
              style={{ '--d': '420ms' }}
            >
              <button
                type="button"
                onClick={() => navigate('/services')}
                className="btn-lime group"
              >
                {t('Check my documents')}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
              <button
                type="button"
                onClick={() => navigate('/how-it-works')}
                className="btn-on-dark"
              >
                {t('How we verify')}
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {quickServices.map((task, index) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => navigate(`/task/${task.id}`)}
                  data-reveal
                  style={{ '--d': `${320 + index * 40}ms` }}
                  className="rounded-pill border border-on-ink/25 bg-white/5 px-3.5 py-1.5 text-sm text-on-ink transition-colors duration-300 ease-gsd hover:border-lime hover:bg-white/10"
                >
                  {lang === 'hi' ? (task.nameHi ?? task.name) : task.name}
                </button>
              ))}
            </div>

            <ul
              className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-on-ink-muted"
              data-reveal
              style={{ '--d': '520ms' }}
            >
              {[
                'Official sources only',
                'Last verified date on every checklist',
                'Nothing stored on a server',
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-lime" />
                  {t(item)}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="-mx-1 w-auto md:mx-auto md:max-w-xl lg:mx-0 lg:w-full lg:max-w-none"
            data-reveal="scale"
            style={{ '--d': '120ms' }}
          >
            <SampleChecklist />
          </div>
        </div>
      </section>

      {/* Popular services */}
      <section className="section bg-page" aria-labelledby="popular-heading">
        <div className="container-page">
          <SectionHeader
            title={t('Popular services')}
            description={t(
              'The checks people start with most often. Every checklist is built from official sources.',
            )}
            action={{ to: '/services', label: t('View all services') }}
          />

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((task, index) => (
              <li
                key={task.id}
                data-reveal
                style={{ '--d': `${Math.min(index, 5) * 60}ms` }}
              >
                <TaskCard task={task} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section
        className="section border-y border-hairline bg-surface"
        aria-labelledby="how-heading"
      >
        <div className="container-page">
          <SectionHeader
            title={t('How it works')}
            description={t('Three steps, about two minutes, no account.')}
            action={{ to: '/how-it-works', label: t('Read the full method') }}
          />

          <ol className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <li
                  key={step.title}
                  className="card relative"
                  data-reveal
                  style={{ '--d': `${Math.min(index, 5) * 80}ms` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm text-on-ink">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <Icon aria-hidden="true" className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="mt-4 font-display text-xl tracking-[-0.04em] text-ink">
                    {t(step.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {t(step.text)}
                  </p>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      {/* What you get */}
      <section className="section bg-page" aria-labelledby="benefits-heading">
        <div className="container-page">
          <SectionHeader
            title={t('What you get')}
            description={t(
              'A checklist you can trust and take with you — not a generic list.',
            )}
          />

          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <li
                  key={benefit.title}
                  className="card flex gap-4"
                  data-reveal
                  style={{ '--d': `${Math.min(index, 5) * 70}ms` }}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-box bg-surface-muted text-ink">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                      {t(benefit.title)}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                      {t(benefit.text)}
                    </p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="on-dark bg-ink" aria-labelledby="cta-heading">
        <div
          className="container-page flex flex-col items-start justify-between gap-6 py-14 sm:py-20 lg:flex-row lg:items-center"
          data-reveal
        >
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-display-md text-balance text-on-ink">
              {t('Ready to check your documents?')}
            </h2>
            <p className="mt-3 text-base text-on-ink-muted">
              {t(
                'Start with one service. Your answers build the checklist and stay in your browser.',
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/services')}
              className="btn-lime group"
            >
              {t('Choose a service')}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </button>
            <button
              type="button"
              onClick={() => navigate('/how-it-works')}
              className="btn-on-dark"
            >
              {t('How we verify')}
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home
