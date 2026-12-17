import { ArrowRight, CheckCircle2, Info } from 'lucide-react'
import fixItData from '../data/fixItData.json' with { type: 'json' }
import { useLanguage } from '../language.js'

function FixItNextAction({ next, allReady, progress }) {
  const { t, lang } = useLanguage()

  const nextDoc = next
    ? fixItData.documents.find((item) => item.id === next.documentId)
    : null
  const nextName = nextDoc
    ? lang === 'hi'
      ? (nextDoc.nameHi ?? nextDoc.name)
      : nextDoc.name
    : ''

  return (
    <section className="card mt-4" aria-labelledby="fix-next-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id="fix-next-heading"
            className="font-display text-xl tracking-[-0.04em] text-ink"
          >
            {t('Progress')}
          </h2>
          <p className="mt-1 text-sm text-secondary">
            {t('{done} of {total} documents ready', {
              done: progress.done,
              total: progress.total,
            })}
          </p>
        </div>
        <span className="text-sm font-medium text-ink">{progress.percent}%</span>
      </div>

      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress.percent}
        aria-label={t('Progress')}
        className="mt-3 h-2.5 w-full overflow-hidden rounded-pill bg-surface-muted"
      >
        <div
          className="h-full rounded-pill bg-ink transition-[width] duration-300 ease-gsd"
          style={{ width: `${progress.percent}%` }}
        />
      </div>

      <div className="mt-5 rounded-card border border-hairline bg-surface-muted p-4">
        {allReady ? (
          <div className="flex items-start gap-3">
            <CheckCircle2 aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-success" />
            <div>
              <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                {t('All documents ready')}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary">
                {t('You have everything needed for this service.')}
              </p>
            </div>
          </div>
        ) : next ? (
          <div className="flex items-start gap-3">
            <ArrowRight aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-ink" />
            <div>
              <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                {t('Do this next')}
              </h3>
              <p className="mt-1 text-[15px] font-medium text-ink">{nextName}</p>
              <p className="mt-1 text-sm text-secondary">
                {t(next.status === 'needs_fix' ? 'Needs fix' : 'To get')}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <Info aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-secondary" />
            <div>
              <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                {t('Nothing to do right now')}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary">
                {t('Every remaining document is blocked. Fix a prerequisite first.')}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default FixItNextAction
