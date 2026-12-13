import {
  ExternalLink,
  LifeBuoy,
  MessageCircleQuestion,
  Phone,
} from 'lucide-react'
import Accordion from './Accordion.jsx'
import Callout from './Callout.jsx'
import { formatDate } from '../utils/format.js'

function HelpPanel({ task }) {
  const help = task.help && typeof task.help === 'object' ? task.help : {}
  const channels = Array.isArray(help.channels) ? help.channels : []
  const verifiedDate = formatDate(task.lastVerified)

  const commonQuestions = [
    {
      question: 'How do I use this checklist?',
      answer:
        'Tick each document you already have. The readiness ring updates as you go, and turns green with a "Ready to go" label at 100%.',
    },
    {
      question: "What if I don't have a document?",
      answer:
        "Open Alternatives and sources under that document to see the options accepted by the official source. If you still can't find one, use the official help channel above.",
    },
    {
      question: 'Is my progress saved?',
      answer:
        'Yes, in this browser only. Papers Ready does not collect or upload your documents or answers.',
    },
    {
      question: 'Can Papers Ready apply for me?',
      answer:
        'No. Papers Ready is a guidance tool. Apply only through the official website.',
    },
    {
      question: 'How current is this list?',
      answer: verifiedDate
        ? `Checked against official sources on ${verifiedDate}. Fees, documents, rules and timelines can change, so confirm on the official site before visiting.`
        : 'Check the official site for the latest rules, fees and timelines before visiting.',
    },
  ]

  return (
    <section aria-labelledby="help-heading">
      <div className="flex items-start gap-3" data-reveal>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-box bg-surface-muted text-ink">
          <LifeBuoy aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2 id="help-heading" className="text-display-sm text-balance">
            Need help?
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-secondary">
            Official help channels for questions about your application.
          </p>
        </div>
      </div>

      {help.intro && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-secondary">
          {help.intro}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {channels.map((channel, index) => (
          <div
            key={channel.label}
            className="card"
            data-reveal
            style={{ '--d': `${Math.min(index, 5) * 50}ms` }}
          >
            <h3 className="font-medium text-ink">{channel.label}</h3>
            {channel.value && (
              <p className="mt-1 font-display text-lg tracking-[-0.03em] text-ink">
                {channel.value}
              </p>
            )}
            {channel.detail && (
              <p className="mt-2 text-sm leading-relaxed text-secondary">
                {channel.detail}
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {channel.phone && (
                <a
                  href={`tel:${channel.phone}`}
                  className="btn-secondary px-4 text-sm"
                  aria-label={`Call ${channel.label} at ${channel.value}`}
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call
                </a>
              )}
              {channel.url && (
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="link-quiet inline-flex min-h-touch items-center gap-1 text-sm"
                >
                  Official page
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}

        {channels.length === 0 && task.officialLink && (
          <div className="card sm:col-span-2">
            <p className="text-sm leading-relaxed text-secondary">
              Check the official site for help with your application.
            </p>
            <a
              href={task.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-3 w-full sm:w-auto"
            >
              Open official website
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      {help.note && (
        <Callout variant="info" className="mt-4">
          <p>{help.note}</p>
        </Callout>
      )}

      <div className="mt-6">
        <h3 className="flex items-center gap-2 font-display text-lg tracking-[-0.03em] text-ink">
          <MessageCircleQuestion aria-hidden="true" className="h-5 w-5 text-ink" />
          Common questions
        </h3>
        <div className="mt-3 space-y-2">
          {commonQuestions.map((item) => (
            <Accordion key={item.question} title={item.question}>
              {item.answer}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HelpPanel
