import {
  ArrowRight,
  CalendarCheck,
  ExternalLink,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import { useLanguage } from '../language.js'

const values = [
  {
    icon: ShieldCheck,
    title: 'Official sources only',
    text: 'Every requirement traces back to a government page, and the link stays on the checklist.',
  },
  {
    icon: CalendarCheck,
    title: 'Honest dates',
    text: 'Each service shows when it was last checked, and anything still open is marked for an official check.',
  },
  {
    icon: LockKeyhole,
    title: 'No accounts',
    text: 'Nothing is stored on a server. Ticks stay in your browser and answers stay in the link.',
  },
  {
    icon: MessageSquareText,
    title: 'Plain language',
    text: 'Short questions, clear reasons and the next step for every document.',
  },
]

const facts = [
  'Free to use',
  'No account needed',
  'Guidance, not an official service',
]

const stack = ['React', 'Vite', 'Tailwind CSS', 'React Router']

const team = [
  { name: 'Tejas Sankhe', role: 'Frontend Development', profileUrl: '' },
  { name: 'Bhargav Raut', role: 'Frontend Development', profileUrl: '' },
  { name: 'Harsh Patil', role: 'UI/UX Design', profileUrl: '' },
  { name: 'Siddhi Patil', role: 'Research and Content', profileUrl: '' },
]

function About() {
  const { t } = useLanguage()
  return (
    <div className="bg-page">
      <PageHeader
        title={t('About Papers Ready')}
        description={t(
          'A free guidance tool that turns confusing government form requirements into a simple, sourced checklist.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('About') }]}
      />

      <div className="container-narrow py-10 sm:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <div>
            <h2 className="text-display-sm" data-reveal>
              {t('Why we built it')}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary" data-reveal style={{ '--d': '60ms' }}>
              {t(
                'Most rejection stories start the same way: the rules were on a government website, but nobody explained which parts applied to your situation. Papers Ready asks a few questions, then builds the list for your service — with a source and a reason for every item.',
              )}
            </p>
            <p className="mt-3 text-base leading-relaxed text-secondary" data-reveal style={{ '--d': '120ms' }}>
              {t(
                'One short checklist you can print or share. Where something is still open, it is marked for an official check instead of being guessed.',
              )}
            </p>
          </div>

          <aside className="card self-start" aria-labelledby="glance-heading" data-reveal style={{ '--d': '60ms' }}>
            <h2 id="glance-heading" className="font-display text-lg tracking-[-0.04em]">
              {t('At a glance')}
            </h2>
            <ul className="mt-3 divide-y divide-hairline text-sm">
              {facts.map((fact) => (
                <li key={fact} className="py-2.5 first:pt-0 last:pb-0">
                  {t(fact)}
                </li>
              ))}
            </ul>
          </aside>
        </div>

        <section className="mt-12" aria-labelledby="values-heading">
          <h2 id="values-heading" className="text-display-sm">
            {t('What we care about')}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className="card group"
                  data-reveal
                  style={{ '--d': `${Math.min(index, 5) * 70}ms` }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-box bg-surface-muted text-ink transition-transform duration-300 ease-gsd group-hover:-rotate-6">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display text-lg tracking-[-0.04em]">
                    {t(value.title)}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                    {t(value.text)}
                  </p>
                </div>
              )
            })}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="team-heading">
          <h2 id="team-heading" className="text-display-sm">
            {t('Our Team')}
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {team.map((member, index) => (
              <article
                key={member.name}
                className="card"
                data-reveal
                style={{ '--d': `${Math.min(index, 5) * 70}ms` }}
              >
                <h3 className="font-display text-lg tracking-[-0.04em]">
                  {member.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                  {t(member.role)}
                </p>
                {member.profileUrl && (
                  <a
                    href={member.profileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-quiet mt-3 inline-flex min-h-touch items-center gap-1 text-sm"
                  >
                    {t('View profile')}
                    <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section
          className="mt-12 rounded-card border border-hairline bg-surface p-6 shadow-sm sm:p-8"
          aria-labelledby="hackathon-heading"
          data-reveal
        >
          <h2 id="hackathon-heading" className="font-display text-xl tracking-[-0.04em]">
            {t('Built for Rack It Up 2026')}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {t(
              'A hackathon project built with React, Vite, Tailwind CSS and React Router. Checklists are data-driven, so a new service can be added without rebuilding the interface.',
            )}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((item) => (
              <li key={item} className="badge-neutral">
                {item}
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/tejassankhe2007/papers-ready"
            target="_blank"
            rel="noreferrer"
            className="link mt-4 inline-flex min-h-touch items-center gap-1 text-sm"
          >
            {t('View the source on GitHub')}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </section>

        <div className="mt-10 border-t border-hairline pt-8" data-reveal>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/services" className="btn-primary group">
              {t('Choose a service')}
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/how-it-works"
              className="link-quiet group inline-flex min-h-touch items-center gap-1 text-sm"
            >
              {t('How we build checklists')}
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform duration-300 ease-gsd group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default About
