import { useState } from 'react'
import { AlertTriangle, ExternalLink, Info } from 'lucide-react'
import { getFixSteps } from '../utils/fixItLogic.js'
import { useLanguage } from '../language.js'

function FixItProblemCard({ issue, documentName }) {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)

  if (!issue) return null

  const isBlocker = issue.severity === 'blocker'
  const fix = getFixSteps(issue)
  const panelId = `fix-problem-${issue.id}`

  return (
    <li
      className={`rounded-card border-2 bg-surface p-4 shadow-sm ${
        isBlocker ? 'border-risk/40' : 'border-warn/40'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink">{documentName}</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">{issue.message}</p>
        </div>
        <span className={isBlocker ? 'badge-risk shrink-0' : 'badge-warn shrink-0'}>
          <span className="inline-flex items-center gap-1">
            {isBlocker ? (
              <AlertTriangle aria-hidden="true" className="h-3.5 w-3.5" />
            ) : (
              <Info aria-hidden="true" className="h-3.5 w-3.5" />
            )}
            {isBlocker ? t('Blocker') : t('Warning')}
          </span>
        </span>
      </div>

      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls={panelId}
        className="btn-secondary mt-3 min-h-touch px-4 text-sm"
      >
        {open ? t('Hide steps') : t('How to fix')}
      </button>

      {open && (
        <div id={panelId} className="mt-3 rounded-field bg-surface-muted p-3">
          <p className="text-sm font-medium text-ink">{fix.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-secondary">{fix.reason}</p>

          <p className="mt-3 text-sm font-medium text-ink">{t('Numbered steps')}</p>
          <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink">
            {fix.steps.map((step, index) => (
              <li key={`${issue.id}-step-${index}`}>{step}</li>
            ))}
          </ol>

          <dl className="mt-3 space-y-1 text-sm text-secondary">
            <div className="flex flex-wrap gap-x-2">
              <dt className="font-medium text-ink">{t('Where to go')}:</dt>
              <dd>{fix.whereToGo}</dd>
            </div>
            {fix.documentsNeeded.length > 0 && (
              <div className="flex flex-wrap gap-x-2">
                <dt className="font-medium text-ink">{t('Documents needed')}:</dt>
                <dd>{fix.documentsNeeded.join(', ')}</dd>
              </div>
            )}
          </dl>

          <p className="mt-3 text-xs text-secondary">
            {t('Official source')}:{' '}
            {fix.officialLink.startsWith('https://') ? (
              <a
                href={fix.officialLink}
                target="_blank"
                rel="noreferrer"
                className="link inline-flex items-center gap-1"
              >
                {t('Official source')}
                <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span>{fix.officialLink}</span>
            )}
          </p>
          {lang === 'hi' && (
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              {t('Official rule text is shown in English as published by the source.')}
            </p>
          )}
        </div>
      )}
    </li>
  )
}

export default FixItProblemCard
