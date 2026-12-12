import {
  ChevronDown,
  ExternalLink,
  LifeBuoy,
  MessageCircleQuestion,
  Phone,
} from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function HelpPanel({ task }) {
  const { t, formatDate, isHindi } = useLanguage()
  const help = task.help && typeof task.help === 'object' ? task.help : {}
  const channels = Array.isArray(help.channels) ? help.channels : []
  const verifiedDate = formatDate(task.lastVerified)
  const englishContentLang = isHindi ? 'en' : undefined

  const commonQuestions = [
    { question: t('help.q1'), answer: t('help.a1') },
    { question: t('help.q2'), answer: t('help.a2') },
    { question: t('help.q3'), answer: t('help.a3') },
    { question: t('help.q4'), answer: t('help.a4') },
    {
      question: t('help.q5'),
      answer: verifiedDate
        ? t('help.a5', { date: verifiedDate })
        : t('help.a5Fallback'),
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
            {t('help.heading')}
          </h2>
          <p className="text-sm text-slate-600">{t('help.subtitle')}</p>
        </div>
      </div>

      {help.intro && (
        <p
          lang={englishContentLang}
          className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600"
        >
          {help.intro}
        </p>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {channels.map((channel) => (
          <div key={channel.label} className="card">
            <h3
              lang={englishContentLang}
              className="font-semibold text-slate-900"
            >
              {channel.label}
            </h3>
            {channel.value && (
              <p className="mt-1 font-display text-lg font-bold text-primary">
                {channel.value}
              </p>
            )}
            {channel.detail && (
              <p
                lang={englishContentLang}
                className="mt-2 text-sm leading-relaxed text-slate-600"
              >
                {channel.detail}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {channel.phone && (
                <a
                  href={`tel:${channel.phone}`}
                  className="btn-primary px-4 text-sm"
                  aria-label={t('help.callAria', {
                    label: channel.label,
                    value: channel.value,
                  })}
                >
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  {t('help.call')}
                </a>
              )}
              {channel.url && (
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-touch items-center gap-1 rounded-lg px-2 text-sm font-semibold text-primary underline underline-offset-2 hover:text-primary-dark"
                >
                  {t('help.officialPage')}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ))}

        {channels.length === 0 && task.officialLink && (
          <div className="card sm:col-span-2">
            <p className="text-sm leading-relaxed text-slate-600">
              {t('help.noChannels')}
            </p>
            <a
              href={task.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-3 w-full sm:w-auto"
            >
              {t('help.openWebsite')}
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        )}
      </div>

      {help.note && (
        <p
          lang={englishContentLang}
          className="mt-3 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-600"
        >
          {help.note}
        </p>
      )}

      <div className="card mt-4">
        <h3 className="flex items-center gap-2 font-semibold text-slate-900">
          <MessageCircleQuestion
            aria-hidden="true"
            className="h-5 w-5 text-primary"
          />
          {t('help.commonQuestions')}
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
