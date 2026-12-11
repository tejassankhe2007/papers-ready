import {
  Banknote,
  ChevronDown,
  Clock,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react'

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
    <section className="mt-8" aria-labelledby="office-heading">
      <h2
        id="office-heading"
        className="font-display text-xl font-bold text-primary"
      >
        Office info
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Where to apply and what to expect. Confirm current details on the
        official site.
      </p>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="card">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900">
            <MapPin aria-hidden="true" className="h-5 w-5 text-primary" />
            Where to apply
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {task.whereToApply ||
              'Check the official site for where to apply.'}
          </p>
        </div>

        <div className="card">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900">
            <Banknote aria-hidden="true" className="h-5 w-5 text-primary" />
            Fee
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {fee.summary || 'Check the official site for the current fee.'}
          </p>

          {feeRows.length > 0 && (
            <details className="group mt-3">
              <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-2 rounded-lg text-sm font-semibold text-primary hover:text-primary-dark [&::-webkit-details-marker]:hidden">
                <span>View fee table</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180"
                />
              </summary>
              <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200">
                {feeRows.map((row) => (
                  <li
                    key={row.category}
                    className="flex flex-col gap-1 px-3 py-2 text-sm sm:flex-row sm:items-start sm:justify-between sm:gap-3"
                  >
                    <span className="text-slate-600">{row.category}</span>
                    <span className="font-semibold text-slate-900">
                      {row.amount}
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}

          {fee.note && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {fee.note}
            </p>
          )}
          {fee.source && (
            <a
              href={fee.source}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-touch items-center gap-1 text-sm font-semibold text-primary underline underline-offset-2"
            >
              {feeSourceLabel}
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="card">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900">
            <Clock aria-hidden="true" className="h-5 w-5 text-primary" />
            Processing time
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {processing.summary ||
              'Check the official site for current timelines.'}
          </p>
          {processing.note && (
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              {processing.note}
            </p>
          )}
          {processing.source && (
            <a
              href={processing.source}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex min-h-touch items-center gap-1 text-sm font-semibold text-primary underline underline-offset-2"
            >
              {processingSourceLabel}
              <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="card">
          <h3 className="flex items-center gap-2 font-semibold text-slate-900">
            <ShieldCheck aria-hidden="true" className="h-5 w-5 text-primary" />
            Official website
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Always confirm the latest fee, documents and timelines before you
            visit.
          </p>
          {task.officialLink && (
            <a
              href={task.officialLink}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-4 w-full sm:w-auto"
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
