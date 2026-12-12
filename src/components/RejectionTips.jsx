import { AlertTriangle, ExternalLink } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function RejectionTips({ tips, sourceLabelByUrl, officialLink }) {
  const { t, isHindi } = useLanguage()

  if (!Array.isArray(tips) || tips.length === 0) return null
  const englishContentLang = isHindi ? 'en' : undefined

  return (
    <section className="mt-8" aria-labelledby="rejection-heading">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-risk-light text-risk">
          <AlertTriangle aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2
            id="rejection-heading"
            className="font-display text-xl font-bold text-primary"
          >
            {t('rejection.heading')}
          </h2>
          <p className="text-sm text-slate-600">{t('rejection.subtitle')}</p>
        </div>
      </div>

      <ol className="mt-4 space-y-3">
        {tips.map((tip, index) => {
          const sourceHref = tip.source ?? officialLink
          const sourceLabel = tip.source
            ? (sourceLabelByUrl?.get(tip.source) ?? t('common.officialSource'))
            : t('common.officialWebsite')

          return (
            <li
              key={tip.title}
              className="rounded-2xl border border-risk/20 bg-white p-4"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-risk-light text-sm font-bold text-risk"
                >
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3
                    lang={englishContentLang}
                    className="font-semibold text-slate-900"
                  >
                    {tip.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    <span className="font-semibold text-slate-800">
                      {t('rejection.fix')}
                    </span>
                    <span lang={englishContentLang}>{tip.fix}</span>
                  </p>
                  {sourceHref && (
                    <a
                      href={sourceHref}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 inline-flex min-h-touch items-center gap-1 text-sm font-semibold text-primary underline underline-offset-2"
                    >
                      {sourceLabel}
                      <ExternalLink
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
                      />
                    </a>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default RejectionTips
