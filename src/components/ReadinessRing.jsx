import useCountUp from '../hooks/useCountUp.js'

/**
 * Readiness ring. Track is the hairline colour, progress is ink, and a full
 * ring switches to success. The SVG is decorative; the surrounding text
 * carries the value for assistive tech.
 */
function ReadinessRing({
  percent = 0,
  size = 120,
  strokeWidth = 10,
  compact = false,
  className = '',
}) {
  const safePercent = Math.min(Math.max(percent, 0), 100)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const animatedPercent = useCountUp(safePercent, 600)
  const offset = circumference * (1 - animatedPercent / 100)
  const isReady = safePercent >= 100

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${
        isReady ? 'animate-ring-glow' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox={`0 0 ${size} ${size}`}
        className="h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className="text-hairline"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          className={isReady ? 'text-success' : 'text-ink'}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>

      {!compact && (
        <span className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl leading-none text-ink">
            {animatedPercent}%
          </span>
          <span className="mt-1 text-[11px] tracking-[-0.02em] text-secondary">
            ready
          </span>
        </span>
      )}
    </div>
  )
}

export default ReadinessRing
