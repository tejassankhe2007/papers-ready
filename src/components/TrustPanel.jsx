import {
  ChevronDown,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function TrustPanel({ task }) {
  const { t, formatDate, isHindi } = useLanguage()
  const sources = Array.isArray(task.sources) ? task.sources : []
  const unverified = Array.isArray(task.unverified) ? task.unverified : []
  const verifiedDate = formatDate(task.lastVerified)
  const englishContentLang = isHindi ? 'en' : undefined

  return (
    <section className="mt-8" aria-labelledby="trust-heading">
      <div className="card">
        <h2
          id="trust-heading"
          className="flex items-center gap-2 font-display text-xl font-bold text-primary"
        >
          <ShieldCheck aria-hidden="true" className="h-5 w-5" />
          {t('trust.heading')}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {verifiedDate ? (
            <>
              {t('trust.verifiedPrefix')}
              <time
                dateTime={task.lastVerified}
                className="font-semibold text-slate-900"
              >
                {verifiedDate}
              </time>
              {t('trust.verifiedSuffix')}
            </>
          ) : (
            t('trust.verifiedFallback')
          )}
        </p>

        {sources.length > 0 && (
          <details className="group mt-3">
            <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-semibold text-primary hover:text-primary-dark [&::-webkit-details-marker]:hidden">
              <span>{t('trust.sources', { count: sources.length })}</span>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="mt-2 space-y-1">
              {sources.map((source) => (
                <li key={source.url} className="rounded-lg px-1 py-1">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-touch items-center gap-2 text-sm font-medium text-primary underline underline-offset-2"
                  >
                    {source.label}
                    <ExternalLink
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                  </a>
                  {source.checked && (
                    <span className="block text-xs text-slate-500">
                      {t('trust.checked', {
                        date: formatDate(source.checked),
                      })}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}

        {unverified.length > 0 && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-900">
              <ShieldAlert aria-hidden="true" className="h-4 w-4 shrink-0" />
              {t('trust.unverifiedHeading')}
            </p>
            <ul
              lang={englishContentLang}
              className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-amber-900"
            >
              {unverified.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-4 rounded-xl bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
          <span className="font-semibold text-slate-900">
            {t('trust.disclaimerLabel')}
          </span>{' '}
          {t('trust.disclaimer')}
        </p>

        {task.officialLink && (
          <a
            href={task.officialLink}
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex min-h-touch items-center gap-2 text-sm font-semibold text-primary underline underline-offset-2"
          >
            {t('trust.openWebsite')}
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </section>
  )
}

export default TrustPanel
