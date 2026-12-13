import { Check, TriangleAlert } from 'lucide-react'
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
      <figure className="glass p-5 transition-transform duration-300 ease-gsd hover:-translate-y-0.5 sm:p-6">
        <p className="inline-flex items-center rounded-[99px] bg-lime px-3 py-1 text-xs font-semibold tracking-[0.01em] text-ink-deep">
          Sample, not a real result
        </p>

        <p className="mt-3 font-display text-xl tracking-[-0.04em] text-[color:var(--ink-on-glass)]">
          Passport checklist
        </p>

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
                stroke="rgba(255, 255, 255, 0.18)"
                strokeWidth="7"
              />
              <circle
                cx="48"
                cy="48"
                r={RADIUS}
                fill="none"
                style={{ stroke: 'var(--lime)' }}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={CIRCUMFERENCE * (1 - animatedPercent / 100)}
              />
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl leading-none text-[color:var(--ink-on-glass)]">
                {animatedPercent}%
              </span>
              <span className="mt-1 text-sm text-[color:var(--muted-on-glass)]">
                ready
              </span>
            </span>
          </div>
          <div className="text-sm">
            <p className="font-medium text-[color:var(--ink-on-glass)]">
              {checkedIds.size} of {documents.length} documents
            </p>
            <p className="mt-1 leading-relaxed text-[color:var(--muted-on-glass)]">
              Tick what you already have. Ticks stay on this device.
            </p>
          </div>
        </div>

        <ul className="mt-5">
          {documents.map((document, index) => {
            const checked = checkedIds.has(document.id)
            return (
              <li
                key={document.id}
                className={`flex min-h-[44px] items-center gap-3 py-3 ${
                  index === 0
                    ? ''
                    : 'border-t border-[color:var(--glass-line)]'
                }`}
              >
                <span
                  aria-hidden="true"
                  style={{ animationDelay: `${500 + index * 100}ms` }}
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 ${
                    checked
                      ? 'animate-check-pop border-lime bg-lime text-ink'
                      : 'border-[color:var(--glass-line)] bg-transparent'
                  }`}
                >
                  {checked && <Check className="h-3 w-3" />}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-snug text-[color:var(--ink-on-glass)]">
                    {document.name}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-[color:var(--muted-on-glass)]">
                    {document.why}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>

        <div
          className="mt-1 flex items-start gap-2.5 border-t border-[color:var(--glass-line)] pt-3"
          data-reveal
          style={{ '--d': '700ms' }}
        >
          <TriangleAlert
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--alert-on-glass)]"
          />
          <p className="text-sm leading-relaxed text-[color:var(--muted-on-glass)]">
            <span className="font-semibold text-[color:var(--alert-on-glass)]">
              Watch out
            </span>{' '}
            {task?.rejectionTips?.[0]?.title ??
              'The address on the form must match your address proof.'}
          </p>
        </div>
      </figure>
    </div>
  )
}

export default SampleChecklist
