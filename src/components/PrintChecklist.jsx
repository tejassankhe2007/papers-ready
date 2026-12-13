import { Check } from 'lucide-react'
import { formatDate } from '../utils/format.js'

function summaryOf(value, fallback) {
  if (typeof value === 'string') return value
  return value?.summary || fallback
}

/**
 * A compact, print-only version of the checklist. It is intentionally not the
 * full page: navigation, buttons, help channels and collapsed source lists are
 * left out so the longest checklist can fit on one A4 sheet.
 */
function PrintChecklist({
  task,
  answers,
  documents,
  checkedIds,
  percent,
  checkedCount,
  totalCount,
  isReady,
}) {
  const checkedSet = new Set(checkedIds)
  const answerLabels = task.questions
    .map(
      (question) =>
        question.options.find((option) => option.value === answers[question.id])
          ?.label,
    )
    .filter(Boolean)
  const verifiedDate = formatDate(task.lastVerified)
  const fee = summaryOf(task.fee, 'Check the official site for the fee.')
  const processing = summaryOf(
    task.processingTime,
    'Check the official site for processing time.',
  )
  const rejectionTips = Array.isArray(task.rejectionTips)
    ? task.rejectionTips.slice(0, 3)
    : []
  const unverified = Array.isArray(task.unverified) ? task.unverified : []

  return (
    <div className="print-checklist hidden print:block">
      <header className="print-header">
        <p className="print-brand">Papers Ready</p>
        <h1>{task.name} — document checklist</h1>
        {answerLabels.length > 0 && (
          <p className="print-answers">{answerLabels.join(' · ')}</p>
        )}
        <p className="print-progress">
          <strong>{isReady ? 'Ready to go' : `${percent}% ready`}</strong>
          {' · '}
          {checkedCount} of {totalCount} documents ticked
        </p>
      </header>

      <section className="print-section">
        <h2>Documents to carry</h2>
        <ul className="print-documents">
          {documents.map((document) => {
            const checked = checkedSet.has(document.id)
            return (
              <li key={document.id} className="print-document">
                <span
                  aria-hidden="true"
                  className={`print-box${checked ? ' print-box-checked' : ''}`}
                >
                  {checked && <Check />}
                </span>
                <span className="print-document-text">
                  <span className="print-document-name">{document.name}</span>
                  <span className="print-document-why">{document.why}</span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      {rejectionTips.length > 0 && (
        <section className="print-section">
          <h2>Top rejection risks</h2>
          <ol className="print-risks">
            {rejectionTips.map((tip) => (
              <li key={tip.title}>
                <strong>{tip.title}</strong>
                {tip.fix && (
                  <span className="print-risk-fix">How to fix: {tip.fix}</span>
                )}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="print-section">
        <h2>Office info</h2>
        <dl className="print-office">
          <div>
            <dt>Where to apply</dt>
            <dd>{task.whereToApply || 'Check the official site.'}</dd>
          </div>
          <div>
            <dt>Fee</dt>
            <dd>{fee}</dd>
          </div>
          <div>
            <dt>Processing time</dt>
            <dd>{processing}</dd>
          </div>
        </dl>
      </section>

      <footer className="print-footer">
        <p>
          <strong>Disclaimer:</strong> This is a guidance tool. Always confirm
          the latest documents, fee and rules on the official website before
          visiting.
        </p>
        <p>
          {verifiedDate ? (
            <>
              Last verified: <strong>{verifiedDate}</strong>
            </>
          ) : (
            'Check the official site for the latest data.'
          )}
        </p>
        {unverified.length > 0 && (
          <p>Some fees or rules on this sheet still need an official check.</p>
        )}
        {task.officialLink && (
          <p className="print-source">
            Official source: <span>{task.officialLink}</span>
          </p>
        )}
      </footer>
    </div>
  )
}

export default PrintChecklist
