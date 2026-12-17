import { useState } from 'react'
import { AlertTriangle, ClipboardList } from 'lucide-react'
import Callout from '../components/Callout.jsx'
import EmptyState from '../components/EmptyState.jsx'
import FixItNextAction from '../components/FixItNextAction.jsx'
import FixItProblemCard from '../components/FixItProblemCard.jsx'
import FixItRoadmap from '../components/FixItRoadmap.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useCheckSession } from '../context/useCheckSession.js'
import fixItData from '../data/fixItData.json' with { type: 'json' }
import { useLanguage } from '../language.js'
import {
  buildRoadmap,
  detectIssues,
  getNextAction,
  getProgress,
} from '../utils/fixItLogic.js'
import { wasReloaded } from '../utils/pageReload.js'

const serviceList = (() => {
  const services = new Map()
  for (const doc of fixItData.documents ?? []) {
    for (const service of doc.services ?? []) {
      if (!services.has(service.id)) services.set(service.id, service)
    }
  }
  return [...services.values()].sort((first, second) =>
    first.name.localeCompare(second.name),
  )
})()

function localName(english, hindi, lang) {
  return lang === 'hi' ? (hindi ?? english) : english
}

function FixItGuide() {
  const { t, lang } = useLanguage()
  const {
    fixItState,
    setFixItService,
    toggleFixItDocument,
    detailsResult,
    photoResult,
    formatResults,
  } = useCheckSession()

  const [showReloadNotice] = useState(() => wasReloaded())

  const serviceId = fixItState?.serviceId ?? ''
  const userDocuments = fixItState?.userDocuments ?? []
  const serviceDocs = (fixItData.documents ?? []).filter((doc) =>
    (doc.services ?? []).some((service) => service.id === serviceId),
  )
  const currentService = serviceList.find((service) => service.id === serviceId) ?? null

  const checkResults = { detailsResult, photoResult, formatResults }
  const checklist = {
    serviceId,
    requiredIds: serviceDocs.map((doc) => doc.id),
    checkedIds: userDocuments,
  }

  const issues = detectIssues(checkResults, checklist)
  const roadmap = buildRoadmap(serviceId, userDocuments, issues)
  const next = getNextAction(roadmap)
  const progress = getProgress(roadmap)
  const allReady =
    Boolean(serviceId) && progress.total > 0 && progress.done === progress.total

  return (
    <div className="bg-page">
      <PageHeader
        title={t('Fix-It Guide with Document Roadmap')}
        description={t('Mark the documents you already have. See what to fix and what to get next.')}
        breadcrumbs={[
          { label: t('Home'), to: '/' },
          { label: t('Fix-It Guide') },
        ]}
      />

      <div className="container-narrow py-8 sm:py-12">
        <Callout variant="official" title={t('Nothing is uploaded')}>
          <p>{t('Your choices and check results stay in this tab only. Refreshing clears them.')}</p>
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
              {t('Choose a service')}
            </legend>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {serviceList.map((service) => {
                const label = localName(service.name, service.nameHi, lang)
                const checked = serviceId === service.id
                return (
                  <label
                    key={service.id}
                    className={`flex min-h-touch cursor-pointer items-center gap-3 rounded-field border p-3.5 transition-colors duration-300 ease-gsd focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${
                      checked
                        ? 'border-ink bg-surface-muted ring-1 ring-ink'
                        : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                    }`}
                  >
                    <input
                      type="radio"
                      name="fix-service"
                      value={service.id}
                      checked={checked}
                      onChange={() => setFixItService(service.id)}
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

        {!serviceId && (
          <div className="mt-6">
            <EmptyState
              icon={ClipboardList}
              title={t('No service selected')}
              description={t('Choose a service above to start your document roadmap.')}
            />
          </div>
        )}

        {serviceId && (
          <>
            {currentService && (
              <p className="mt-4 text-sm font-medium text-secondary">
                {localName(currentService.name, currentService.nameHi, lang)}
              </p>
            )}

            <FixItNextAction next={next} allReady={allReady} progress={progress} />

            <section className="card mt-4" aria-labelledby="fix-owned-heading">
              <h2
                id="fix-owned-heading"
                className="font-display text-xl tracking-[-0.04em] text-ink"
              >
                {t('Your documents')}
              </h2>
              <p className="mt-1 text-sm text-secondary">
                {t('Tick what you already have. Nothing is uploaded or saved.')}
              </p>

              {serviceDocs.length > 0 ? (
                <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                  {serviceDocs.map((doc) => {
                    const label = localName(doc.name, doc.nameHi, lang)
                    const checked = userDocuments.includes(doc.id)
                    return (
                      <li key={doc.id}>
                        <label
                          className={`flex min-h-touch cursor-pointer items-start gap-3 rounded-field border p-3 text-left transition-colors duration-300 ease-gsd focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink ${
                            checked
                              ? 'border-ink bg-surface-muted'
                              : 'border-hairline-strong bg-surface hover:bg-surface-muted'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleFixItDocument(doc.id)}
                            className="sr-only"
                          />
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                              checked ? 'border-ink bg-ink text-on-ink' : 'border-hairline-strong'
                            }`}
                          >
                            {checked && (
                              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                                <path
                                  d="M3 8.5l3 3 7-7"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            )}
                          </span>
                          <span className="min-w-0 flex-1 text-[15px] font-medium text-ink">
                            {label}
                          </span>
                        </label>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-secondary">
                  {t('No fix-it steps available for this service yet.')}
                </p>
              )}
            </section>

            <section className="card mt-4" aria-labelledby="fix-problems-heading">
              <h2
                id="fix-problems-heading"
                className="font-display text-xl tracking-[-0.04em] text-ink"
              >
                {t('Problems found')}
              </h2>

              {issues.length > 0 ? (
                <ul className="mt-4 space-y-3">
                  {issues.map((issue) => {
                    const doc = (fixItData.documents ?? []).find(
                      (item) => item.id === issue.documentId,
                    )
                    const name = doc
                      ? localName(doc.name, doc.nameHi, lang)
                      : issue.documentId
                    return (
                      <FixItProblemCard
                        key={issue.id}
                        issue={issue}
                        documentName={name}
                      />
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {t('No problems found')}
                </p>
              )}
            </section>

            <section className="card mt-4" aria-labelledby="fix-roadmap-heading">
              <h2
                id="fix-roadmap-heading"
                className="font-display text-xl tracking-[-0.04em] text-ink"
              >
                {t('Document roadmap')}
              </h2>
              <div className="mt-4">
                <FixItRoadmap roadmap={roadmap} />
              </div>
            </section>

            <p className="mt-6 text-sm leading-relaxed text-secondary">
              {t('This guide is guidance only. It is not official approval.')}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-secondary">
              {t('Your choices stay in this tab’s memory and are cleared when you refresh.')}
            </p>
          </>
        )}
      </div>
    </div>
  )
}

export default FixItGuide
