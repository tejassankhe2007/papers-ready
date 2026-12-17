import { AlertTriangle, ExternalLink, CheckCircle2, Info } from 'lucide-react'
import { useState } from 'react'
import Callout from '../components/Callout.jsx'
import PageHeader from '../components/PageHeader.jsx'
import fixGuide from '../data/fixGuide.json'
import { formatDate } from '../i18n/translations.js'
import { useLanguage } from '../language.js'
import { wasReloaded } from '../utils/pageReload.js'

const SUPPORTED_SERVICE_IDS = ['pan', 'voter-id']

function localName(english, hindi, lang) {
  return lang === 'hi' ? (hindi ?? english) : english
}

function SourceLine({ source, checkedOn, label, t, lang }) {
  if (!source && !checkedOn) return null

  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary">
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          className="link inline-flex items-center gap-1"
          aria-label={`${t('Official source')}: ${label}`}
        >
          {t('Official source')}
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      )}
      {checkedOn && (
        <span>
          {t('Checked on')} {formatDate(checkedOn, lang)}
        </span>
      )}
    </p>
  )
}

function FixGuide() {
  const { t, lang } = useLanguage()
  const [showReloadNotice] = useState(() => wasReloaded())
  const initialService = SUPPORTED_SERVICE_IDS.includes(fixGuide.services?.pan?.id)
    ? 'pan'
    : Object.keys(fixGuide.services ?? {})[0] ?? ''
  const [serviceId, setServiceId] = useState(initialService)
  const [selectedDocId, setSelectedDocId] = useState(null)

  const service = serviceId ? fixGuide.services[serviceId] : null
  const documents = service?.documents ?? []
  const unverified = service?.unverified ?? []
  const selectedDoc = documents.find((doc) => doc.id === selectedDocId) ?? null

  function handleServiceChange(nextServiceId) {
    if (nextServiceId === serviceId) return
    setServiceId(nextServiceId)
    setSelectedDocId(null)
  }

  function handleDocChange(nextDocId) {
    setSelectedDocId((previous) => (previous === nextDocId ? null : nextDocId))
  }

  return (
    <div className="bg-page">
      <PageHeader
        title={t('Fix-It Guide')}
        description={t('Official rules and fix-it steps for government document photos')}
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('Fix-It Guide') },
        ]}
      />

      <div className="container-narrow py-8 sm:py-12">
        <Callout variant="official" title={t('About this guide')}>
          <p>{t('Every fix-it step comes from an official source. Anything we could not verify is shown as Not verified.')}</p>
        </Callout>

        {showReloadNotice && (
          <div
            role="status"
            className="mt-4 flex items-start gap-3 rounded-card border border-warn/40 bg-warn-tint p-4 text-sm leading-relaxed text-warn"
          >
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{t('This page was refreshed, so any earlier selections have been cleared. Please choose the service again.')}</p>
          </div>
        )}

        <section className="card mt-6" aria-labelledby="fix-service-heading">
          <fieldset>
            <legend
              id="fix-service-heading"
              className="font-display text-xl tracking-[-0.04em] text-ink"
            >
              {t('Which service?')}
            </legend>
            <p className="mt-1 text-sm text-secondary">
              {t('Choose a service to see its document roadmap.')}
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {SUPPORTED_SERVICE_IDS.map((id) => {
                const spec = fixGuide.services[id]
                if (!spec) return null
                const label = localName(spec.name, spec.nameHi, lang)
                const checked = serviceId === id
                return (
                  <label
                    key={id}
                    className={`flex min-h-touch cursor-pointer items-center gap-3 rounded-field border p-4 transition-colors duration-300 ease-gsd focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${
                      checked
                        ? 'border-ink bg-surface-muted ring-1 ring-ink'
                        : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fix-service"
                      value={id}
                      checked={checked}
                      onChange={() => handleServiceChange(id)}
                      className="sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                        checked ? 'border-ink' : 'border-hairline-strong'
                      }`}
                    >
                      {checked && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                    </span>
                    <span className="text-[15px] font-medium text-ink">{label}</span>
                  </label>
                )
              })}
            </div>
          </fieldset>
        </section>

        {service && (
          <section className="card mt-4" aria-labelledby="fix-roadmap-heading">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2
                  id="fix-roadmap-heading"
                  className="font-display text-xl tracking-[-0.04em] text-ink"
                >
                  {t('Document roadmap')}
                </h2>
                <p className="mt-1 text-sm text-secondary">
                  {t('Official rules and fix-it steps for {service}.', {
                    service: localName(service.name, service.nameHi, lang),
                  })}
                </p>
                {service.lastChecked && (
                  <p className="mt-1 text-sm text-secondary">
                    {t('Last checked')} {formatDate(service.lastChecked, lang)}
                  </p>
                )}
              </div>
              <span className="badge-neutral">
                {localName(service.name, service.nameHi, lang)}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {t('Choose a document below to see its official rule and fix-it step.')}
            </p>

            <ul className="mt-4 space-y-3">
              {documents.map((doc) => {
                const checked = selectedDocId === doc.id
                const label = localName(doc.name, doc.nameHi, lang)
                return (
                  <li key={doc.id}>
                    <button
                      type="button"
                      onClick={() => handleDocChange(doc.id)}
                      aria-expanded={checked}
                      aria-controls={`fix-step-${doc.id}`}
                      className={`flex min-h-touch w-full items-center gap-3 rounded-field border p-3.5 text-left transition-colors duration-300 ease-gsd focus:outline-none focus:ring-[3px] focus:ring-ink/15 ${
                        checked
                          ? 'border-ink bg-surface-muted ring-1 ring-ink'
                          : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                          checked ? 'border-ink' : 'border-hairline-strong'
                        }`}
                      >
                        {checked && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[15px] font-medium text-ink">{label}</span>
                        <span lang="en" className="block text-xs text-secondary">
                          {doc.rule}
                        </span>
                      </span>
                      <span className="badge-success shrink-0">{t('Official rule')}</span>
                    </button>

                    {checked && (
                      <div
                        id={`fix-step-${doc.id}`}
                        className="mt-2 rounded-field border border-hairline bg-surface-muted p-4"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-success" />
                          <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                            {t('Fix-it step')}
                          </h3>
                        </div>
                        <p lang="en" className="mt-2 text-sm leading-relaxed text-ink">
                          {doc.fixStep}
                        </p>
                        {doc.fixStepHi && (
                          <p className="mt-1 text-sm leading-relaxed text-secondary">{doc.fixStepHi}</p>
                        )}
                        {lang === 'hi' && (
                          <p className="mt-2 text-xs leading-relaxed text-secondary">
                            {t('Official rule text is shown in English as published by the source.')}
                          </p>
                        )}
                        <SourceLine
                          source={doc.source}
                          checkedOn={doc.checkedOn}
                          label={label}
                          t={t}
                          lang={lang}
                        />
                      </div>
                    )}
                  </li>
                )
              })}
            </ul>

            {unverified.length > 0 && (
              <section
                className="mt-6 rounded-card border border-warn/40 bg-warn-tint p-4"
                aria-labelledby="fix-unverified-heading"
              >
                <h3
                  id="fix-unverified-heading"
                  className="font-display text-lg tracking-[-0.04em] text-ink"
                >
                  {t('Not verified')}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-secondary">
                  {t('These items could not be verified from official sources. Check the official website before applying.')}
                </p>
                <ul className="mt-3 space-y-3">
                  {unverified.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-medium text-ink">
                        {localName(item.label, item.labelHi, lang)}
                      </p>
                      <span className="badge-warn shrink-0">{t('Not verified')}</span>
                      {item.note && (
                        <p lang="en" className="w-full text-xs leading-relaxed text-secondary">
                          {item.note}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </section>
        )}

        {service && selectedDoc && (
          <p className="mt-4 text-sm text-secondary">
            {t('This guide is guidance only. It is not official approval.')}
          </p>
        )}

        {!service && (
          <div className="card mt-4 flex items-start gap-3 p-5 text-sm text-secondary">
            <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{t('No fix-it steps available for this service yet.')}</p>
          </div>
        )}

        <p className="mt-6 text-sm leading-relaxed text-secondary">
          {t('Always confirm the current rules on the official website before you apply.')}
        </p>
      </div>
    </div>
  )
}

export default FixGuide
