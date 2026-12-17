import { AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react'
import { useCheckSession } from '../context/useCheckSession.js'
import { useLanguage } from '../language.js'

const FIELDS = [
  {
    field: 'pan',
    labelKey: 'formatCheck.panLabel',
    placeholderKey: 'formatCheck.panPlaceholder',
    hintKey: 'formatCheck.panHint',
    inputMode: 'text',
    autoCapitalize: 'characters',
  },
  {
    field: 'aadhaar',
    labelKey: 'formatCheck.aadhaarLabel',
    placeholderKey: 'formatCheck.aadhaarPlaceholder',
    hintKey: 'formatCheck.aadhaarHint',
    inputMode: 'numeric',
    autoCapitalize: 'off',
  },
  {
    field: 'pin',
    labelKey: 'formatCheck.pinLabel',
    placeholderKey: 'formatCheck.pinPlaceholder',
    hintKey: 'formatCheck.pinHint',
    inputMode: 'numeric',
    autoCapitalize: 'off',
  },
  {
    field: 'ifsc',
    labelKey: 'formatCheck.ifscLabel',
    placeholderKey: 'formatCheck.ifscPlaceholder',
    hintKey: 'formatCheck.ifscHint',
    inputMode: 'text',
    autoCapitalize: 'characters',
  },
]

/**
 * Optional quick format checks for PAN, Aadhaar, PIN code and IFSC.
 * Inputs and results live only in in-memory Context and are never saved.
 */
function FormatChecks() {
  const { t, lang } = useLanguage()
  const { formatInputs, formatResults, setFormatInput } = useCheckSession()
  const englishLang = lang === 'hi' ? 'en' : undefined

  return (
    <section className="card mt-6" aria-labelledby="format-check-heading">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2">
          <ShieldCheck
            aria-hidden="true"
            className="mt-1 h-5 w-5 shrink-0 text-ink"
          />
          <div>
            <h2
              id="format-check-heading"
              className="font-display text-xl tracking-[-0.04em] text-ink"
            >
              {t('formatCheck.heading')}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-secondary">
              {t('formatCheck.intro')}
            </p>
          </div>
        </div>
        <span className="badge-warn">{t('formatCheck.disclaimer')}</span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FIELDS.map((item) => {
          const result = formatResults[item.field]
          const inputId = `format-${item.field}`
          const hintId = `${inputId}-hint`
          const resultId = `${inputId}-result`
          const isInvalid = result.status === 'invalid'
          const isValid = result.status === 'valid'
          const inputState = isInvalid
            ? 'border-risk focus:border-risk focus:ring-risk/15'
            : isValid
              ? 'border-success focus:border-success focus:ring-success/15'
              : ''

          return (
            <div key={item.field}>
              <label
                htmlFor={inputId}
                className="block text-sm font-medium text-ink"
              >
                {t(item.labelKey)}
              </label>
              <input
                id={inputId}
                type="text"
                value={formatInputs[item.field]}
                onChange={(event) =>
                  setFormatInput(item.field, event.target.value)
                }
                placeholder={t(item.placeholderKey)}
                autoComplete="off"
                autoCapitalize={item.autoCapitalize}
                spellCheck="false"
                inputMode={item.inputMode}
                aria-invalid={isInvalid ? 'true' : undefined}
                aria-describedby={
                  result.status === 'empty'
                    ? hintId
                    : `${hintId} ${resultId}`
                }
                className={`input mt-1 ${inputState}`}
              />
              <p id={hintId} className="mt-1 text-xs text-secondary">
                {t(item.hintKey)}
              </p>

              {result.status !== 'empty' && (
                <div
                  id={resultId}
                  aria-live="polite"
                  className={`mt-2 rounded-field border p-3 text-sm ${
                    isValid
                      ? 'border-success/40 bg-success-tint text-success'
                      : 'border-risk/30 bg-risk-tint text-risk'
                  }`}
                >
                  <p className="flex items-start gap-2 font-medium">
                    {isValid ? (
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                    ) : (
                      <AlertTriangle
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0"
                      />
                    )}
                    <span lang={isInvalid ? englishLang : undefined}>
                      {isValid ? t('formatCheck.valid') : result.reason}
                    </span>
                  </p>
                  <p className="mt-1 text-xs font-medium opacity-90">
                    {t('formatCheck.disclaimer')}
                  </p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FormatChecks
