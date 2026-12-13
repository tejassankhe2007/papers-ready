import { AlertTriangle, Check } from 'lucide-react'
import useCountUp from '../hooks/useCountUp.js'
import tasks from '../data/tasks.json'

const task = tasks.find((item) => item.id === 'passport')
const documents = (task?.documents ?? []).slice(0, 3)
const checkedIds = new Set(documents.slice(0, 2).map((doc) => doc.id))
const percent = documents.length
  ? Math.round((checkedIds.size / documents.length) * 100)
  : 0

const RADIUS = 40
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function SampleChecklist() {
  const animatedPercent = useCountUp(percent, 600)

  return (
    <div className="on-dark relative">
      <figure className="relative rounded-panel border border-on-ink/10 bg-ink p-5 text-on-ink shadow-panel transition-all duration-300 ease-gsd hover:-translate-y-1 hover:shadow-lift sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="inline-flex animate-float items-center gap-1.5 rounded-pill bg-lime px-2.5 py-1 text-[10px] font-semibold tracking-[0.02em] text-ink [animation-delay:600ms]">
              Sample
            </p>
            <p className="mt-2 font-display text-xl tracking-[-0.04em] text-on-ink">
              Passport checklist
            </p>
          </div>
          <p className="text-right text-[11px] leading-tight text-on-ink-muted">
            Not a real
            <br />
            result
          </p>
        </div>

        <div className="mt-5 flex items-center gap-4">
          <div className="relative h-[96px] w-[96px] shrink-0">
            <svg
              viewBox="0 0 96 96"
              className="h-full w-full -rotate-90"
              aria-hidden="true"
            >
              <circle
                cx="48"
                cy="48"
                r={RADIUS}
                fill="none"
                className="text-on-ink/20"
                stroke="currentColor"
                strokeWidth="7"
              />
              <circle
                cx="48"
                cy="48"
                r={RADIUS}
                fill="none"
                className="text-lime"
                stroke="currentColor"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - animatedPercent / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl leading-none text-on-ink">
                {animatedPercent}%
              </span>
              <span className="mt-1 text-[10px] text-on-ink-muted">ready</span>
            </span>
          </div>
          <div className="text-sm">
            <p className="font-medium text-on-ink">
              {checkedIds.size} of {documents.length} documents
            </p>
            <p className="mt-1 text-on-ink-muted">
              Tick what you already have. Ticks stay on this device.
            </p>
          </div>
        </div>

        <ul className="mt-5 space-y-2">
          {documents.map((document, index) => {
            const checked = checkedIds.has(document.id)
            return (
              <li
                key={document.id}
                className="flex items-start gap-3 rounded-field border border-on-ink/10 bg-ink-high/60 px-3 py-2.5"
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 ${
                    checked
                      ? 'animate-check-pop border-lime bg-lime text-ink'
                      : 'border-on-ink/30 bg-transparent'
                  }`}
                >
                  {checked && <Check className="h-3 w-3" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-snug text-on-ink">
                    {document.name}
                  </span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-on-ink-muted">
                    {document.why}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>

        <div
          className="mt-3 flex items-start gap-2.5 rounded-field border-l-4 border-risk bg-risk/15 px-3 py-2.5"
          data-reveal
          style={{ '--d': '700ms' }}
        >
          <AlertTriangle
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-on-ink"
          />
          <p className="text-[11px] leading-snug text-on-ink">
            <span className="font-semibold">Watch out:</span>{' '}
            {task?.rejectionTips?.[0]?.title ??
              'The address on the form must match your address proof.'}
          </p>
        </div>
      </figure>
    </div>
  )
}

export default SampleChecklist
