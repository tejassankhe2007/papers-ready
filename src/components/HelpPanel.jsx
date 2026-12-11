import {
  ChevronDown,
  ExternalLink,
  LifeBuoy,
  MessageCircleQuestion,
  Phone,
} from 'lucide-react'

function formatDate(value) {
  if (!value) return null
  const date = new Date(`${value}T00:00:00`)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

function HelpPanel({ task }) {
  const help = task.help && typeof task.help === 'object' ? task.help : {}
  const channels = Array.isArray(help.channels) ? help.channels : []
  const verifiedDate = formatDate(task.lastVerified)

  const commonQuestions = [
    {
      question: 'How do I use this checklist?',
      answer:
        'Tick each document you already have. The readiness bar updates as you go, and turns green with a "Ready to go" badge at 100%.',
    },
    {
      question: "What if I don't have a document?",
      answer:
        "Open Alternatives under that document to see the options accepted by the official source. If you still can't find one, use the official help channel above.",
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
    <section className="mt-8" aria-labelledby="help-heading">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
          <LifeBuoy aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2
            id="help-heading"
            className="font-display text-xl font-bold text-primary"
          >
            Need help?
          </h2>
          <p className="text-sm text-slate-600">
            Official help channels for questions about your application.
          </p>
        </div>
      </div>

      {help.intro && (
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
          {help.intro}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <div key={channel.label} className="card">
            <h3 className="font-semibold text-slate-900">{channel.label}</h3>
            {channel.value && (
              <p className="mt-1 font-display text-lg font-bold text-primary">
                {channel.value}
              </p>
            )}
            {channel.detail && (
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {channel.detail}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {channel.phone && (
                <a
                  href={`tel:${channel.phone}`}
                  className="btn-primary px-4 text-sm"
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
                  className="inline-flex min-h-touch items-center gap-1 rounded-lg px-2 text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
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
            <p className="text-sm leading-relaxed text-slate-600">
              Check the official site for help with your application.
            </p>
            <a
              href={task.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-3 w-full sm:w-auto"
            >
              Open official website
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      {help.note && (
        <p className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
          {help.note}
        </p>
      )}

      <div className="card mt-4">
        <h3 className="flex items-center gap-2 font-semibold text-slate-900">
          <MessageCircleQuestion
            aria-hidden="true"
            className="h-5 w-5 text-primary"
          />
          Common questions
        </h3>
        <div className="mt-2 divide-y divide-slate-200">
          {commonQuestions.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-3 rounded-lg py-2 text-sm font-semibold text-slate-800 hover:text-primary [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="pb-3 pr-7 text-sm leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HelpPanel
