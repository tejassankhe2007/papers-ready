import { ExternalLink, ShieldCheck } from 'lucide-react'
import Accordion from './Accordion.jsx'
import Callout from './Callout.jsx'
import { formatDate } from '../utils/format.js'

function TrustPanel({ task }) {
  const sources = Array.isArray(task.sources) ? task.sources : []
  const unverified = Array.isArray(task.unverified) ? task.unverified : []
  const verifiedDate = formatDate(task.lastVerified)

  return (
    <section aria-labelledby="trust-heading">
      <div className="card" data-reveal>
        <h2
          id="trust-heading"
          className="flex items-center gap-2 text-display-sm text-balance"
        >
          <ShieldCheck aria-hidden="true" className="h-6 w-6 shrink-0 text-ink" />
          Last verified
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-secondary">
          {verifiedDate ? (
            <>
              Checked against official sources on{' '}
              <time dateTime={task.lastVerified} className="font-medium text-ink">
                {verifiedDate}
              </time>
              .
            </>
          ) : (
            'Check the official site for the latest rules.'
          )}
        </p>

        {sources.length > 0 && (
          <Accordion
            title={`Sources checked (${sources.length})`}
            className="mt-4"
          >
            <ul className="space-y-2">
              {sources.map((source) => (
                <li key={source.url}>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="link inline-flex min-h-touch items-center gap-2 text-sm"
                  >
                    {source.label}
                    <ExternalLink
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                  </a>
                  {source.checked && (
                    <span className="block text-xs text-muted">
                      Checked {formatDate(source.checked)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Accordion>
        )}

        {unverified.length > 0 && (
          <Callout
            variant="info"
            title="Check these on the official site"
            className="mt-4"
          >
            <ul className="list-disc space-y-2 pl-4">
              {unverified.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Callout>
        )}

        <Callout
          variant="official"
          title="Guidance, not an official service"
          className="mt-4"
        >
          <p>
            Always confirm the latest documents, fees and rules on the official
            website before visiting.
          </p>
        </Callout>

        {task.officialLink && (
          <a
            href={task.officialLink}
            target="_blank"
            rel="noreferrer"
            className="link mt-4 inline-flex min-h-touch items-center gap-2 text-sm"
          >
            Open the official website
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        )}
      </div>
    </section>
  )
}

export default TrustPanel
