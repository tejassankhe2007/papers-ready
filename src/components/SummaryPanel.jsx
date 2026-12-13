import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Printer,
  RotateCcw,
  Share2,
} from 'lucide-react'
import Callout from './Callout.jsx'
import ReadinessRing from './ReadinessRing.jsx'
import useCountUp from '../hooks/useCountUp.js'
import { useLanguage } from '../language.js'
import { factText } from '../utils/format.js'

function SummaryPanel({
  percent,
  checkedCount,
  totalCount,
  isReady,
  verified,
  hasUnverified,
  fee,
  processing,
  sourceUrl,
  shareState,
  onShare,
  onPrint,
  onStartOver,
}) {
  const { t } = useLanguage()
  const animatedPercent = useCountUp(percent, 600)
  const feeText = factText(fee)
  const processingText = factText(processing)
  return (
    <div className="card space-y-5">
      <div>
        <h2 className="font-display text-xl tracking-[-0.04em]">
          {t('Your readiness')}
        </h2>
        <p className="mt-1 text-sm leading-relaxed text-secondary">
          {t('Tick what you already have. Ticks stay in this browser.')}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <ReadinessRing percent={percent} size={112} />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink" aria-live="polite">
            {checkedCount} / {totalCount} {t('documents ready')}
          </p>
          <p className="mt-1 text-sm text-secondary">
            {animatedPercent}% {t('complete')}
          </p>
          {isReady && (
            <span className="badge-success mt-2 animate-pop [animation-duration:300ms]">
              <CheckCircle2 aria-hidden="true" className="h-3.5 w-3.5" />
              {t('Ready to go')}
            </span>
          )}
        </div>
      </div>

      {isReady && (
        <Callout
          variant="success"
          title="Every document is ticked"
          className="animate-pop [animation-duration:300ms] [animation-delay:300ms]"
        >
          <p>
            You have everything on this list. Check the official site for the
            current fee and office timing before you travel.
          </p>
        </Callout>
      )}

      <div className="border-t border-hairline pt-4">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-medium text-ink">{t('Office and fees')}</h3>
          <a
            href="#office-heading"
            className="link-quiet inline-flex min-h-touch items-center gap-1 text-sm"
          >
            {t('Details')}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
        <dl className="mt-1 space-y-1.5 text-sm">
          {feeText && (
            <div>
              <dt className="text-secondary">{t('Fee')}</dt>
              <dd className="line-clamp-3" title={feeText}>
                {feeText}
              </dd>
            </div>
          )}
          {processingText && (
            <div>
              <dt className="text-secondary">{t('Processing time')}</dt>
              <dd className="line-clamp-3" title={processingText}>
                {processingText}
              </dd>
            </div>
          )}
        </dl>
      </div>

      <div className="space-y-2 border-t border-hairline pt-5">
        <button type="button" onClick={onShare} className="btn-primary w-full">
          <Share2 aria-hidden="true" className="h-4 w-4" />
          {t('Share checklist')}
        </button>
        <button type="button" onClick={onPrint} className="btn-secondary w-full">
          <Printer aria-hidden="true" className="h-4 w-4" />
          {t('Print / Save as PDF')}
        </button>
        <button type="button" onClick={onStartOver} className="btn-ghost w-full">
          <RotateCcw aria-hidden="true" className="h-4 w-4" />
          {t('Start over')}
        </button>
      </div>

      {shareState.status && (
        <p
          role="status"
          aria-live="polite"
          className={`animate-pop text-sm font-medium [animation-duration:300ms] ${
            shareState.isError ? 'text-risk' : 'text-success'
          }`}
        >
          {shareState.status}
        </p>
      )}

      {shareState.manualUrl && (
        <div>
          <label htmlFor="share-link" className="text-sm font-medium text-ink">
            {t('Share link')}
          </label>
          <input
            id="share-link"
            readOnly
            value={shareState.manualUrl}
            onFocus={(event) => event.currentTarget.select()}
            onClick={(event) => event.currentTarget.select()}
            className="input mt-1"
          />
        </div>
      )}

      <div className="space-y-1 border-t border-hairline pt-4 text-xs text-muted">
        <p>
          {hasUnverified
            ? verified
              ? `${t('Checked')} ${verified}. ${t('Some details still need a check.')}`
              : t('Some details still need a check.')
            : verified
              ? `${t('Last verified')} ${verified}`
              : t('Not yet verified')}
        </p>
        {sourceUrl && (
          <a
            href={sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="link-quiet inline-flex items-center gap-1"
          >
            {t('Official source')}
            <ExternalLink aria-hidden="true" className="h-3 w-3" />
          </a>
        )}
        <p>{t('Guidance only. Confirm fees and rules on the official site.')}</p>
      </div>
    </div>
  )
}

export default SummaryPanel
