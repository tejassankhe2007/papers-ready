import {
  Banknote,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react'
import Accordion from './Accordion.jsx'
import { factText } from '../utils/format.js'

function OfficeInfo({ task, sourceLabelByUrl }) {
  const fee =
    typeof task.fee === 'string' ? { summary: task.fee } : (task.fee ?? {})
  const processing =
    typeof task.processingTime === 'string'
      ? { summary: task.processingTime }
      : (task.processingTime ?? {})
  const feeRows = Array.isArray(fee.rows) ? fee.rows : []
  const feeSourceLabel = fee.source
    ? (sourceLabelByUrl?.get(fee.source) ?? 'Official fee source')
    : null
  const processingSourceLabel = processing.source
    ? (sourceLabelByUrl?.get(processing.source) ?? 'Official timeline source')
    : null

  return (
    <section aria-labelledby="office-heading">
      <h2 id="office-heading" className="text-display-sm text-balance">
        Office and fees
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-secondary">
        Where to apply and what to expect. Confirm current details on the
        official site.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="card" data-reveal>
          <h3 className="flex items-center gap-2 font-medium text-ink">
            <MapPin aria-hidden="true" className="h-5 w-5 text-ink" />
            Where to apply
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {task.whereToApply ||
              'Check the official site for where to apply.'}
          </p>
        </div>

        <div className="card" data-reveal style={{ '--d': '40ms' }}>
          <h3 className="flex items-center gap-2 font-medium text-ink">
            <Banknote aria-hidden="true" className="h-5 w-5 text-ink" />
            Fee
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {factText(task.fee) ||
              'Check the official site for the current fee.'}
          </p>

          {feeRows.length > 0 && (
            <Accordion title="View fee table" className="mt-3">
              <ul className="divide-y divide-hairline rounded-field border border-hairline">
                {feeRows.map((row) => (
                  <li
                    key={row.category}
                    className="flex flex-col gap-1 px-3 py-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                  >
                    <span>{row.category}</span>
                    <span className="font-medium text-ink">{row.amount}</span>
                  </li>
                ))}
              </ul>
            </Accordion>
          )}

          {fee.note && (
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {fee.note}
            </p>
          )}
          {fee.source && (
            <a
              href={fee.source}
              target="_blank"
              rel="noreferrer"
              className="link-quiet mt-2 inline-flex min-h-touch items-center gap-1 text-sm"
            >
              {feeSourceLabel}
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="card" data-reveal style={{ '--d': '80ms' }}>
          <h3 className="flex items-center gap-2 font-medium text-ink">
            <Clock aria-hidden="true" className="h-5 w-5 text-ink" />
            Processing time
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            {factText(task.processingTime) ||
              'Check the official site for current timelines.'}
          </p>
          {processing.note && (
            <p className="mt-3 text-xs leading-relaxed text-muted">
              {processing.note}
            </p>
          )}
          {processing.source && (
            <a
              href={processing.source}
              target="_blank"
              rel="noreferrer"
              className="link-quiet mt-2 inline-flex min-h-touch items-center gap-1 text-sm"
            >
              {processingSourceLabel}
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="card" data-reveal style={{ '--d': '120ms' }}>
          <h3 className="flex items-center gap-2 font-medium text-ink">
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-ink" />
            Official website
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-secondary">
            Always confirm the latest fee, documents and timelines before you
            visit.
          </p>
          {task.officialLink && (
            <a
              href={task.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary mt-4 w-full sm:w-auto"
            >
              Open official site
              <ExternalLink aria-hidden="true" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}

export default OfficeInfo
