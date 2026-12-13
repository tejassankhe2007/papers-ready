import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion.jsx'
import Callout from '../components/Callout.jsx'
import PageHeader from '../components/PageHeader.jsx'
import tasks from '../data/tasks.json'
import { useLanguage } from '../language.js'
import { formatDate } from '../utils/format.js'

const steps = [
  {
    title: 'Find the official page',
    text: 'We start on the government website that publishes the service requirements, not on forums, blogs or social posts.',
  },
  {
    title: 'Record the rules with sources',
    text: 'Documents, fees, forms and timelines are written down with a link to the page each rule came from.',
  },
  {
    title: 'Turn conditions into questions',
    text: 'Only details that change your document list become questions: application type, age, address situation and similar.',
  },
  {
    title: 'Map every document',
    text: 'Each item keeps its reason, the alternatives the official source accepts, and a plain answer to “what if I do not have it?”.',
  },
  {
    title: 'Mark what is still unclear',
    text: 'If a detail cannot be confirmed, the service notes point you to the official source instead of guessing.',
  },
  {
    title: 'Date the check',
    text: 'Every service shows the date it was last checked, so you can judge how fresh the guidance is.',
  },
]

const faqs = [
  {
    question: 'Is my data stored?',
    answer:
      'No. Your answers stay in the link and your ticks stay in this browser. Nothing is sent to a server, and there is no account.',
  },
  {
    question: 'Is this an official service?',
    answer:
      'No. Papers Ready is independent guidance. Apply and pay only through the official government website.',
  },
  {
    question: 'How are the checklists verified?',
    answer:
      'Each service is built from official government pages, with a source link for every requirement. The last verified date is shown on the page, and the service notes explain any limits in the available guidance.',
  },
  {
    question: 'What if the rules change?',
    answer:
      'Fees, forms and timelines can change. The official website always takes priority, so confirm the current details there before you apply or visit an office.',
  },
  {
    question: 'Does it cover every state?',
    answer:
      'Not yet. It covers the five services listed on the Services page. State or local office rules can differ, so confirm with your office before travelling.',
  },
]

const latestVerified = tasks
  .map((task) => task.lastVerified)
  .filter(Boolean)
  .sort()
  .at(-1)

function HowItWorks() {
  const { t } = useLanguage()
  return (
    <div className="bg-page">
      <PageHeader
        title={t('How it works')}
        description={t(
          'A short method, built around official sources and honest dates. Every checklist follows the same six steps.',
        )}
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('How it works') },
        ]}
      >
        {latestVerified && (
          <span className="badge-neutral">
            <CalendarCheck aria-hidden="true" className="h-3.5 w-3.5" />
            {t('Latest check')} · {formatDate(latestVerified)}
          </span>
        )}
      </PageHeader>

      <div className="container-narrow py-10 sm:py-14">
        <p className="max-w-prose text-base leading-relaxed text-secondary" data-reveal>
          {t(
            'A checklist is only useful if you can see where each rule came from. This is the method behind every list on Papers Ready.',
          )}
        </p>

        <ol className="mt-9 space-y-9">
          {steps.map((step, index) => {
            const isLast = index === steps.length - 1
            return (
              <li
                key={step.title}
                className="relative pl-14"
                data-reveal
                style={{ '--d': `${Math.min(index, 5) * 80}ms` }}
              >
                {!isLast && (
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-10 h-[calc(100%-0.5rem)] w-px bg-hairline"
                  />
                )}
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-sm text-on-ink">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h2 className="font-display text-xl tracking-[-0.04em]">
                  {t(step.title)}
                </h2>
                <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-secondary">
                  {t(step.text)}
                </p>
              </li>
            )
          })}
        </ol>

        <div data-reveal>
          <Callout variant="info" title={t('What this tool does not do')} className="mt-10">
          <ul className="list-disc space-y-1.5 pl-4">
            <li>{t('It does not replace the official website.')}</li>
            <li>{t('It does not check your actual documents.')}</li>
            <li>{t('It does not store anything on a server.')}</li>
            </ul>
          </Callout>
        </div>

        <section className="mt-12" aria-labelledby="faq-heading" data-reveal>
          <h2 id="faq-heading" className="text-display-sm">
            {t('Common questions')}
          </h2>
          <div className="mt-4 space-y-2">
            {faqs.map((faq) => (
              <Accordion key={faq.question} title={t(faq.question)}>
                {t(faq.answer)}
              </Accordion>
            ))}
          </div>
        </section>

        <div className="mt-12 border-t border-hairline pt-8" data-reveal>
          <Link to="/services" className="btn-primary">
            {t('Choose a service')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-secondary">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" />
            {t('Each service page shows its own last-checked date and any open items.')}
          </p>
        </div>
      </div>
    </div>
  )
}

export default HowItWorks
