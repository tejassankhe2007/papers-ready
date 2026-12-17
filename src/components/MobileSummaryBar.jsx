import { Printer, Share2 } from 'lucide-react'
import ReadinessRing from './ReadinessRing.jsx'
import { useLanguage } from '../language.js'

function MobileSummaryBar({
  percent,
  checkedCount,
  totalCount,
  status,
  isError,
  onShare,
  onPrint,
}) {
  const { t } = useLanguage()
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 animate-slide-up border-t border-hairline bg-surface/95 px-4 py-3 backdrop-blur-xl lg:hidden print:hidden">
      {status && (
        <p
          role="status"
          className={`mb-2 text-xs font-medium ${
            isError ? 'text-risk' : 'text-success'
          }`}
        >
          {status}
        </p>
      )}
      <div className="flex items-center gap-3">
        <ReadinessRing percent={percent} size={44} strokeWidth={5} compact />

        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium text-ink">
            {checkedCount} / {totalCount} {t('ready')}
          </p>
          <p
            key={percent}
            className="animate-fade-in text-xs text-secondary [animation-duration:150ms]"
          >
            {percent}% {t('complete')}
          </p>
        </div>

        <button
          type="button"
          onClick={onPrint}
          aria-label={t('Print or save as PDF')}
          className="inline-flex min-h-touch min-w-touch items-center justify-center rounded-pill text-ink transition-colors duration-300 ease-gsd hover:bg-surface-muted"
        >
          <Printer aria-hidden="true" className="h-5 w-5" />
        </button>
        <button type="button" onClick={onShare} className="btn-primary px-5">
          <Share2 aria-hidden="true" className="h-4 w-4" />
          {t('Share')}
        </button>
      </div>
    </div>
  )
}

export default MobileSummaryBar
