import { Check, ChevronDown, ExternalLink, Lightbulb } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function DocumentItem({
  document,
  isChecked,
  onToggle,
  sourceLabelByUrl,
  officialLink,
}) {
  const { t, field, isHindi } = useLanguage()
  const whyId = `document-why-${document.id}`
  const alternatives = Array.isArray(document.alternatives)
    ? document.alternatives
    : []
  const sourceHref = document.source ?? officialLink
  const sourceLabel = document.source
    ? (sourceLabelByUrl?.get(document.source) ?? t('common.officialSource'))
    : t('common.officialWebsite')
  const documentName = field(document, 'name')
  const englishContentLang = isHindi ? 'en' : undefined

  return (
    <li
      className={`rounded-2xl border-2 transition-colors ${
        isChecked
          ? 'border-success bg-success-light/40'
          : 'border-slate-200 bg-white'
      }`}
    >
      <label className="flex min-h-touch cursor-pointer items-start gap-4 rounded-2xl p-4 focus-within:ring-2 focus-within:ring-primary/40 focus-within:ring-offset-2">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(document.id)}
          aria-label={documentName}
          aria-describedby={whyId}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border-2 transition-colors ${
            isChecked
              ? 'border-success bg-success text-white'
              : 'border-slate-300 bg-white'
          }`}
        >
          {isChecked && <Check className="h-4 w-4" />}
        </span>
        <span className="min-w-0 flex-1">
          <span
            className={`block text-base font-semibold ${
              isChecked ? 'text-success' : 'text-slate-900'
            }`}
          >
            {documentName}
          </span>
          <span
            id={whyId}
            lang={englishContentLang}
            className="mt-1 block text-sm leading-relaxed text-slate-600"
          >
            {document.why}
          </span>
        </span>
      </label>

      <div className="border-t border-slate-200/80 px-4 pb-4 pt-3">
        {alternatives.length > 0 && (
          <details className="group">
            <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-semibold text-primary hover:text-primary-dark [&::-webkit-details-marker]:hidden">
              <span>
                {t('document.alternatives', { count: alternatives.length })}
              </span>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
              />
            </summary>
            <ul className="mt-1 space-y-2 pb-1 pl-1" lang={englishContentLang}>
              {alternatives.map((alternative) => (
                <li
                  key={alternative}
                  className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-success"
                  />
                  <span>{alternative}</span>
                </li>
              ))}
            </ul>
            <p className="mt-1 pl-1 text-xs text-slate-500">
              {t('document.alternativesNote')}
            </p>
          </details>
        )}

        <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 p-3">
          <p className="flex items-center gap-2 text-sm font-semibold text-amber-900">
            <Lightbulb aria-hidden="true" className="h-4 w-4 shrink-0" />
            {t('document.missingHeading')}
          </p>
          <p
            lang={document.ifMissing ? englishContentLang : undefined}
            className="mt-1 text-sm leading-relaxed text-amber-900"
          >
            {document.ifMissing || t('document.missingFallback')}
          </p>
          {sourceHref && (
            <a
              href={sourceHref}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-touch items-center gap-1 text-sm font-semibold text-primary underline underline-offset-2"
            >
              {sourceLabel}
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </li>
  )
}

export default DocumentItem
