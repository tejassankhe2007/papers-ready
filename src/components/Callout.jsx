import { AlertTriangle, CheckCircle2, Info, ShieldCheck } from 'lucide-react'

const variants = {
  info: {
    icon: Info,
    className: 'border-l-secondary/50 bg-surface-muted',
    iconClassName: 'text-secondary',
  },
  official: {
    icon: ShieldCheck,
    className: 'border-l-ink bg-surface',
    iconClassName: 'text-ink',
  },
  success: {
    icon: CheckCircle2,
    className: 'border-l-success bg-success-tint text-ink',
    iconClassName: 'text-success',
  },
  risk: {
    icon: AlertTriangle,
    className: 'border-l-risk bg-risk-tint text-ink',
    iconClassName: 'text-risk',
  },
}

function Callout({ variant = 'info', title, children, className = '' }) {
  const { icon: Icon, className: variantClassName, iconClassName } =
    variants[variant] ?? variants.info

  return (
    <div
      className={`flex gap-3 rounded-card border-y border-r border-l-4 border-y-hairline border-r-hairline p-4 text-sm leading-relaxed text-secondary ${variantClassName} ${className}`}
    >
      <Icon
        aria-hidden="true"
        className={`mt-0.5 h-5 w-5 shrink-0 ${iconClassName}`}
      />
      <div className="min-w-0">
        {title && (
          <p className="font-display text-base tracking-[-0.03em] text-ink">
            {title}
          </p>
        )}
        <div className={title ? 'mt-1' : undefined}>{children}</div>
      </div>
    </div>
  )
}

export default Callout
