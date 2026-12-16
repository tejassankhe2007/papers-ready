import { ExternalLink, Info } from 'lucide-react'
import { formatDate } from '../i18n/translations.js'
import { useLanguage } from '../language.js'
import {
  getMethod,
  getMethodSpecs,
  getMethodUnverified,
} from '../utils/photoChecks.js'

function PhotoSpecList({ docSpec, docName, methodId }) {
  const { t, lang } = useLanguage()
  if (!docSpec) return null

  const method = getMethod(docSpec, methodId)
  const methodName = method
    ? lang === 'hi'
      ? (method.nameHi ?? method.name)
      : method.name
    : ''
  const specs = getMethodSpecs(docSpec, methodId)
  const unverified = getMethodUnverified(docSpec, methodId)

  return (
    <section className="card mt-6" aria-labelledby="photo-specs-heading">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h2
            id="photo-specs-heading"
            className="font-display text-xl tracking-[-0.04em] text-ink"
          >
            {t('Official photo rules')}
          </h2>
          <p className="mt-1 text-sm text-secondary">
            {docName}
            {methodName ? ` · ${methodName}` : ''}
          </p>
          {docSpec.lastChecked && (
            <p className="mt-1 text-sm text-secondary">
              {t('Last checked')} {formatDate(docSpec.lastChecked, lang)}
            </p>
          )}
        </div>
        <span className="badge-neutral">{docName}</span>
      </div>

      {lang === 'hi' && (
        <p className="mt-4 text-xs leading-relaxed text-secondary">
          {t(
            'Official rule text is shown in English as published by the source.',
          )}
        </p>
      )}

      <ul className="mt-4 space-y-3">
        {specs.map((spec) => (
          <li
            key={spec.id}
            className="rounded-field border border-hairline bg-surface-muted p-3"
          >
            <p lang="en" className="text-sm font-medium text-ink">
              {spec.label}
            </p>
            <p
              lang="en"
              className="mt-0.5 text-sm leading-relaxed text-ink"
            >
              {spec.value}
            </p>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary">
              <a
                href={spec.source}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-1"
                aria-label={`${t('Official source')}: ${spec.label}`}
              >
                {t('Official source')}
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
              <span>
                {t('Checked on')} {formatDate(spec.checkedOn, lang)}
              </span>
            </p>
          </li>
        ))}
      </ul>

      {unverified.length > 0 && (
        <div className="mt-5 border-t border-hairline pt-4">
          <p className="flex items-start gap-2 text-sm leading-relaxed text-secondary">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
            {t(
              'These items could not be verified from official sources. Check the official website before uploading.',
            )}
          </p>
          <ul className="mt-3 space-y-2">
            {unverified.map((item) => (
              <li
                key={item.id}
                className="rounded-field border border-warn/40 bg-warn-tint p-3"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p lang="en" className="text-sm font-medium text-ink">
                    {item.label}
                  </p>
                  <span className="badge-warn shrink-0">
                    {t('Not verified')}
                  </span>
                </div>
                {item.note && (
                  <p
                    lang="en"
                    className="mt-1 text-xs leading-relaxed text-secondary"
                  >
                    {item.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

export default PhotoSpecList
