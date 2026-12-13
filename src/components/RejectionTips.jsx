import { AlertTriangle, ExternalLink } from 'lucide-react'

function RejectionTips({ tips, sourceLabelByUrl, officialLink }) {
  if (!Array.isArray(tips) || tips.length === 0) return null

  return (
    <section aria-labelledby="rejection-heading">
      <div className="flex items-start gap-3" data-reveal>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-box bg-risk-tint text-risk">
          <AlertTriangle aria-hidden="true" className="h-5 w-5" />
        </span>
        <div>
          <h2
            id="rejection-heading"
            className="text-display-sm text-balance"
          >
            Rejection risks
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-secondary">
            The top reasons applications get sent back, and how to avoid them.
          </p>
        </div>
      </div>

      <ol className="mt-4 space-y-3">
        {tips.map((tip, index) => {
          const sourceHref = tip.source ?? officialLink
          const sourceLabel = tip.source
            ? (sourceLabelByUrl?.get(tip.source) ?? 'Official source')
            : 'Official website'

          return (
            <li
              key={tip.title}
              data-reveal
              style={{ '--d': `${Math.min(index, 5) * 70}ms` }}
              className="rounded-card border border-y-hairline border-r-hairline border-l-4 border-l-risk bg-surface p-4 shadow-sm sm:p-5"
            >
              <div className="flex items-start gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-risk-tint font-display text-sm text-risk"
                >
                  {index + 1}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg tracking-[-0.03em] text-ink">
                    {tip.title}
                  </h3>

                  <div className="mt-2 rounded-field bg-risk-tint p-3 text-sm leading-relaxed text-ink">
                    <span className="font-medium">How to fix: </span>
                    {tip.fix}
                  </div>

                  {sourceHref && (
                    <a
                      href={sourceHref}
                      target="_blank"
                      rel="noreferrer"
                      className="link-quiet mt-1 inline-flex min-h-touch items-center gap-1 text-sm"
                    >
                      {sourceLabel}
                      <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export default RejectionTips
