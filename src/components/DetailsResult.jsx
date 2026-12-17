import { AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import { useLanguage } from '../language.js'

const STATUS_STYLES = {
  match: {
    Icon: CheckCircle2,
    box: 'border-success/40 bg-success-tint',
    border: 'border-success/40',
    text: 'text-success',
    pill: 'bg-success text-on-ink',
  },
  watch: {
    Icon: AlertTriangle,
    box: 'border-warn/40 bg-warn-tint',
    border: 'border-warn/40',
    text: 'text-warn',
    pill: 'bg-warn text-on-ink',
  },
  mismatch: {
    Icon: XCircle,
    box: 'border-risk/40 bg-risk-tint',
    border: 'border-risk/40',
    text: 'text-risk',
    pill: 'bg-risk text-on-ink',
  },
}

const STATUS_LABEL_KEYS = {
  match: 'detailsCheck.statusMatch',
  watch: 'detailsCheck.statusWatch',
  mismatch: 'detailsCheck.statusMismatch',
}

const OVERALL_KEYS = {
  match: 'detailsCheck.resultsOverallMatch',
  watch: 'detailsCheck.resultsOverallWatch',
  mismatch: 'detailsCheck.resultsOverallMismatch',
}

const FIELD_LABEL_KEYS = {
  name: 'detailsCheck.fieldName',
  dob: 'detailsCheck.fieldDob',
  address: 'detailsCheck.fieldAddress',
}

function DetailsResult({ result, headingRef }) {
  const { t, lang } = useLanguage()

  if (!result) return null

  const overallStyle = STATUS_STYLES[result.overall] ?? STATUS_STYLES.watch
  const OverallIcon = overallStyle.Icon
  const englishLang = lang === 'hi' ? 'en' : undefined

  return (
    <section className="mt-8" aria-labelledby="details-result-heading">
      <div className={`rounded-card border-2 p-5 ${overallStyle.box}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <OverallIcon
              aria-hidden="true"
              className={`mt-0.5 h-6 w-6 shrink-0 ${overallStyle.text}`}
            />
            <div>
              <h2
                id="details-result-heading"
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-xl tracking-[-0.04em] text-ink focus:outline-none"
              >
                {t('detailsCheck.resultsHeading')}
              </h2>
              <p className={`mt-1 text-sm font-medium ${overallStyle.text}`}>
                {t(OVERALL_KEYS[result.overall] ?? OVERALL_KEYS.watch)}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex min-h-touch items-center rounded-full px-4 py-2 text-sm font-medium ${overallStyle.pill}`}
          >
            {t(STATUS_LABEL_KEYS[result.overall] ?? STATUS_LABEL_KEYS.watch)}
          </span>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {result.fields.map((entry) => {
          const style = STATUS_STYLES[entry.status] ?? STATUS_STYLES.watch
          const Icon = style.Icon
          return (
            <li
              key={entry.field}
              className={`rounded-card border-2 bg-surface p-4 shadow-sm ${style.border}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                  {t(FIELD_LABEL_KEYS[entry.field] ?? entry.field)}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${style.pill}`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {t(STATUS_LABEL_KEYS[entry.status] ?? STATUS_LABEL_KEYS.watch)}
                </span>
              </div>
              <ul
                lang={englishLang}
                className={`mt-2 space-y-1 text-sm leading-relaxed ${style.text}`}
              >
                {entry.reasons.map((reason) => (
                  <li key={reason} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-current"
                    />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </li>
          )
        })}
      </ul>

      <p className="mt-4 text-sm text-secondary">
        {t('detailsCheck.resultNote')}
      </p>
      <p className="mt-1 text-sm text-secondary">
        {t('detailsCheck.resultMemoryNote')}
      </p>
    </section>
  )
}

export default DetailsResult
