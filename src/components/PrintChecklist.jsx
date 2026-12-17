import { Check } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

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
  const { t, field, formatDate, isHindi } = useLanguage()
  const checkedSet = new Set(checkedIds)
  const taskName = field(task, 'name')
  const answerLabels = task.questions
    .map(
      (question) =>
        field(
          question.options.find(
            (option) => option.value === answers[question.id],
          ),
          'label',
        ) || null,
    )
    .filter(Boolean)
  const verifiedDate = formatDate(task.lastVerified)
  const fee = summaryOf(task.fee, t('office.feeFallback'))
  const processing = summaryOf(
    task.processingTime,
    t('office.processingFallback'),
  )
  const englishContentLang = isHindi ? 'en' : undefined

  return (
    <div className="print-checklist hidden print:block">
      <header className="print-header">
        <p className="print-brand">Papers Ready</p>
        <h1>{t('print.title', { task: taskName })}</h1>
        {answerLabels.length > 0 && (
          <p className="print-answers">{answerLabels.join(' · ')}</p>
        )}
        <p className="print-progress">
          <strong>
            {isReady
              ? t('checklist.readyToGo')
              : t('checklist.percentReady', { percent })}
          </strong>
          {' · '}
          {t('checklist.documentsTicked', {
            checked: checkedCount,
            total: totalCount,
          })}
        </p>
      </header>

      <section className="print-section">
        <h2>{t('print.documents')}</h2>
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
                  <span className="print-document-name">
                    {field(document, 'name')}
                  </span>
                  <span
                    lang={englishContentLang}
                    className="print-document-why"
                  >
                    {document.why}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="print-section">
        <h2>{t('print.office')}</h2>
        <dl className="print-office">
          <div>
            <dt>{t('print.where')}</dt>
            <dd>{task.whereToApply || t('office.whereFallback')}</dd>
          </div>
          <div>
            <dt>{t('print.fee')}</dt>
            <dd>{fee}</dd>
          </div>
          <div>
            <dt>{t('print.processing')}</dt>
            <dd>{processing}</dd>
          </div>
        </dl>
      </section>

      <footer className="print-footer">
        <p>
          <strong>{t('trust.disclaimerLabel')}</strong>{' '}
          {t('print.disclaimer')}
        </p>
        <p>
          {verifiedDate
            ? t('print.lastVerified', { date: verifiedDate })
            : t('print.lastVerifiedFallback')}
        </p>
        {task.officialLink && (
          <p className="print-source">
            {t('print.officialSource')} <span>{task.officialLink}</span>
          </p>
        )}
      </footer>
    </div>
  )
}

export default PrintChecklist
