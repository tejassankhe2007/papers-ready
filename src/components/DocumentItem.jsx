import { Check, ExternalLink } from 'lucide-react'
import Accordion from './Accordion.jsx'
import Callout from './Callout.jsx'
import { useLanguage } from '../language.js'

function DocumentItem({
  document,
  isChecked,
  onToggle,
  sourceLabelByUrl,
  officialLink,
  index = 0,
}) {
  const { lang, t } = useLanguage()
  const whyId = `document-why-${document.id}`
  const displayName =
    lang === 'hi' ? (document.nameHi ?? document.name) : document.name
  const alternatives = Array.isArray(document.alternatives)
    ? document.alternatives
    : []
  const required =
    !document.showIf || Object.keys(document.showIf).length === 0
  const sourceHref = document.source ?? officialLink
  const sourceLabel = document.source
    ? (sourceLabelByUrl?.get(document.source) ?? t('Official source'))
    : t('Official website')

  return (
    <li
      data-reveal
      style={{ '--d': `${Math.min(index, 5) * 60}ms` }}
      className={`rounded-card border bg-surface shadow-sm transition-colors duration-300 ease-gsd hover:border-hairline-strong ${
        isChecked
          ? 'border-y-hairline border-r-hairline border-l-4 border-l-success'
          : 'border-hairline'
      }`}
    >
      <label className="flex min-h-touch cursor-pointer items-start gap-4 rounded-card p-4 focus-within:ring-[3px] focus-within:ring-ink/20 focus-within:ring-offset-2 focus-within:ring-offset-page sm:p-5">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => onToggle(document.id)}
          aria-label={displayName}
          aria-describedby={whyId}
          className="sr-only"
        />
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] border-2 transition-colors duration-300 ease-gsd ${
            isChecked
              ? 'animate-check-pop border-success bg-success text-white'
              : 'border-hairline-strong bg-surface'
          }`}
        >
          {isChecked && <Check className="h-4 w-4" strokeWidth={3} />}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-display text-lg font-semibold tracking-[-0.03em] text-ink">
              {displayName}
            </span>
            <span className={required ? 'badge-neutral' : 'badge-warn'}>
              {required ? t('Required') : t('If applicable')}
            </span>
          </span>

          {lang === 'en' && document.nameHi && (
            <span
              className="mt-0.5 block font-devanagari text-sm text-secondary"
              lang="hi"
            >
              {document.nameHi}
            </span>
          )}

          <span id={whyId} className="mt-1 block text-sm leading-relaxed text-secondary">
            {document.why}
          </span>
        </span>
      </label>

      <div className="px-4 pb-4 sm:px-5">
        <Accordion
          title={t('Alternatives and sources')}
          subtitle={
            alternatives.length > 0
              ? `${alternatives.length} ${t('accepted alternatives')}`
              : t('What if you do not have it')
          }
        >
          {alternatives.length > 0 && (
            <>
              <p className="text-sm font-medium text-ink">
                {t('Accepted alternatives')}
              </p>
              <ul className="mt-2 space-y-2">
                {alternatives.map((alternative) => (
                  <li key={alternative} className="flex items-start gap-2">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-4 w-4 shrink-0 text-success"
                    />
                    <span>{alternative}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted">
                {t('Only alternatives listed by the official source are shown.')}
              </p>
            </>
          )}

          <Callout
            variant="risk"
            title={t("What if I don't have it?")}
            className="mt-3"
          >
            <p>
              {document.ifMissing ||
                t('Check the official site for accepted alternatives.')}
            </p>
            {sourceHref && (
              <a
                href={sourceHref}
                target="_blank"
                rel="noreferrer"
                className="link mt-2 inline-flex min-h-touch items-center gap-1"
              >
                {sourceLabel}
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            )}
          </Callout>
        </Accordion>
      </div>
    </li>
  )
}

export default DocumentItem
