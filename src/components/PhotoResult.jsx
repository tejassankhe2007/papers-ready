import {
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  Info,
  XCircle,
} from 'lucide-react'
import { formatDate } from '../i18n/translations.js'
import { useLanguage } from '../language.js'
import { formatFileSize, formatRatio } from '../utils/photoChecks.js'

const STATUS_STYLES = {
  match: {
    Icon: CheckCircle2,
    box: 'border-success/40 bg-success-tint',
    border: 'border-success/40',
    text: 'text-success',
    pill: 'bg-success text-on-ink',
  },
  watch: {
    Icon: AlertTriangle,
    box: 'border-warn/40 bg-warn-tint',
    border: 'border-warn/40',
    text: 'text-warn',
    pill: 'bg-warn text-on-ink',
  },
  mismatch: {
    Icon: XCircle,
    box: 'border-risk/40 bg-risk-tint',
    border: 'border-risk/40',
    text: 'text-risk',
    pill: 'bg-risk text-on-ink',
  },
  unverified: {
    Icon: Info,
    box: 'border-hairline-strong bg-surface-muted',
    border: 'border-hairline-strong',
    text: 'text-secondary',
    pill: 'bg-ink text-on-ink',
  },
  unknown: {
    Icon: Info,
    box: 'border-hairline-strong bg-surface-muted',
    border: 'border-hairline-strong',
    text: 'text-secondary',
    pill: 'border border-hairline-strong bg-surface-muted text-ink',
  },
}

const STATUS_LABEL_KEYS = {
  match: 'Match',
  watch: 'Watch out',
  mismatch: 'Mismatch',
  unverified: 'Not verified',
  unknown: 'Could not check',
}

const CHECK_TITLE_KEYS = {
  format: 'File format',
  fileSize: 'File size',
  dpi: 'Photo DPI',
  colour: 'Colour photo',
  shape: 'Photo shape',
}

const OVERALL_STYLES = {
  pass: {
    Icon: CheckCircle2,
    box: 'border-success/40 bg-success-tint',
    text: 'text-success',
    pill: 'bg-success text-on-ink',
    label: 'Looks okay',
    message: 'These checked details look okay.',
  },
  review: {
    Icon: AlertTriangle,
    box: 'border-warn/40 bg-warn-tint',
    text: 'text-warn',
    pill: 'bg-warn text-on-ink',
    label: 'Check again',
    message: 'Some items need a second look.',
  },
  issue: {
    Icon: XCircle,
    box: 'border-risk/40 bg-risk-tint',
    text: 'text-risk',
    pill: 'bg-risk text-on-ink',
    label: 'Fix needed',
    message: 'This photo needs a fix before uploading.',
  },
}

function SourceLine({ source, checkedOn, label, t, lang }) {
  if (!source && !checkedOn) return null

  return (
    <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-secondary">
      {source && (
        <a
          href={source}
          target="_blank"
          rel="noreferrer"
          className="link inline-flex items-center gap-1"
          aria-label={`${t('Official source')}: ${label}`}
        >
          {t('Official source')}
          <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      )}
      {checkedOn && (
        <span>
          {t('Checked on')} {formatDate(checkedOn, lang)}
        </span>
      )}
    </p>
  )
}

function CheckMessage({ check, t }) {
  if (check.id === 'format') {
    const reason =
      check.status === 'match'
        ? t('The file format matches the official requirement.')
        : t(
            'The official format is {expected}. Save or convert the photo before uploading.',
            { expected: check.expected },
          )

    return (
      <>
        <p className="text-sm text-secondary">
          {t('This file')}:{' '}
          <span lang="en" className="font-medium text-ink">
            {check.actual}
          </span>
        </p>
        <p className="text-sm text-secondary">
          {t('Official format')}:{' '}
          <span lang="en" className="font-medium text-ink">
            {check.expected}
          </span>
        </p>
        <p className="mt-1 text-sm leading-relaxed">{reason}</p>
      </>
    )
  }

  if (check.id === 'fileSize') {
    const reason =
      check.status === 'match'
        ? t('The file size is within the official limit of {limit} KB.', {
            limit: check.limitKb,
          })
        : t(
            'The file is larger than the official limit of {limit} KB. Compress the photo before uploading.',
            { limit: check.limitKb },
          )

    return (
      <>
        <p className="text-sm text-secondary">
          {t('This file')}:{' '}
          <span className="font-medium text-ink">
            {formatFileSize(check.actualBytes)}
          </span>
        </p>
        <p className="text-sm text-secondary">
          {t('Official limit')}:{' '}
          <span className="font-medium text-ink">
            {t('Maximum {limit} KB', { limit: check.limitKb })}
          </span>
        </p>
        <p className="mt-1 text-sm leading-relaxed">{reason}</p>
      </>
    )
  }

  if (check.id === 'dpi') {
    const officialRule =
      check.ruleKind === 'maxExclusive'
        ? `${t('Less than')} ${check.ruleValue} DPI`
        : `${check.ruleValue} DPI`

    let reason
    if (check.status === 'match') {
      reason = t('The photo DPI matches the official rule.')
    } else if (check.status === 'mismatch') {
      reason =
        check.ruleKind === 'maxExclusive'
          ? t(
              'The official rule is less than {value} DPI. Use a photo tool to set the DPI before uploading.',
              { value: check.ruleValue },
            )
          : t(
              'The official rule is {value} DPI. Use a photo tool to set the DPI before uploading.',
              { value: check.ruleValue },
            )
    } else {
      reason = t(
        'We could not read the DPI from this file. Check the DPI in a photo tool before uploading.',
      )
    }

    return (
      <>
        <p className="text-sm text-secondary">
          {t('This file')}:{' '}
          <span className="font-medium text-ink">
            {check.actualDpi !== null
              ? `${check.actualDpi} DPI`
              : t('Could not read')}
          </span>
        </p>
        <p className="text-sm text-secondary">
          {t('Official photo')}:{' '}
          <span className="font-medium text-ink">{officialRule}</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed">{reason}</p>
      </>
    )
  }

  if (check.id === 'colour') {
    const actual =
      check.detectedColour === true
        ? t('Colour detected')
        : check.detectedColour === false
          ? t('Looks black and white')
          : t('Could not check')

    let reason
    if (check.status === 'match') {
      reason = t('Colour information was found in the photo.')
    } else if (check.status === 'mismatch') {
      reason = t(
        'This photo looks black and white. The official rule asks for a colour photograph.',
      )
    } else {
      reason = t(
        'We could not check the colour of this photo on this device.',
      )
    }

    return (
      <>
        <p className="text-sm text-secondary">
          {t('Your photo')}:{' '}
          <span className="font-medium text-ink">{actual}</span>
        </p>
        <p className="mt-1 text-sm leading-relaxed">{reason}</p>
      </>
    )
  }

  if (check.id === 'shape') {
    let reason
    if (check.status === 'match') {
      reason = t('The shape matches the official photo size.')
    } else if (check.status === 'watch') {
      reason = check.orientationIssue
        ? t(
            'The official size is {height} cm high × {width} cm wide. Rotate or crop the photo to portrait.',
            { height: check.heightCm, width: check.widthCm },
          )
        : t(
            'The shape is close to the official photo size, but a small crop will make it exact.',
          )
    } else if (check.status === 'mismatch') {
      reason = t(
        'The shape does not match the official photo size. Crop the photo before uploading.',
      )
    } else {
      reason = t('The official photo shape could not be verified.')
    }

    return (
      <>
        <dl className="grid gap-1 text-sm text-secondary sm:grid-cols-2">
          <div>
            <dt className="inline">{t('Your photo')}: </dt>
            <dd className="inline text-ink">
              {check.width} × {check.height} px
              {check.actualRatio
                ? ` (${t('ratio')} ${formatRatio(check.actualRatio)})`
                : ''}
            </dd>
          </div>
          {check.officialSize && (
            <div>
              <dt className="inline">{t('Official photo')}: </dt>
              <dd className="inline text-ink">
                {check.officialSize}
                {check.officialRatio
                  ? ` (${t('ratio')} ${formatRatio(check.officialRatio)})`
                  : ''}
              </dd>
            </div>
          )}
        </dl>
        <p className="mt-2 text-sm leading-relaxed">{reason}</p>
      </>
    )
  }

  return null
}

function PhotoResult({ result, headingRef, manualSpecs = [] }) {
  const { t, lang } = useLanguage()

  if (!result) return null

  const overallStyle = OVERALL_STYLES[result.overall] ?? OVERALL_STYLES.review
  const OverallIcon = overallStyle.Icon
  const unverified = result.unverified ?? []

  return (
    <section className="mt-8" aria-labelledby="photo-result-heading">
      <div className={`rounded-card border-2 p-5 ${overallStyle.box}`}>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <OverallIcon
              aria-hidden="true"
              className={`mt-0.5 h-6 w-6 shrink-0 ${overallStyle.text}`}
            />
            <div>
              <h2
                id="photo-result-heading"
                ref={headingRef}
                tabIndex={-1}
                className="font-display text-xl tracking-[-0.04em] text-ink focus:outline-none"
              >
                {t('Photo check result')}
              </h2>
              <p className={`mt-1 text-sm font-medium ${overallStyle.text}`}>
                {t(overallStyle.message)}
              </p>
            </div>
          </div>
          <span
            className={`inline-flex min-h-touch items-center rounded-full px-4 py-2 text-sm font-medium ${overallStyle.pill}`}
          >
            {t(overallStyle.label)}
          </span>
        </div>
      </div>

      <ul className="mt-4 space-y-3">
        {result.checks.map((check) => {
          const style = STATUS_STYLES[check.status] ?? STATUS_STYLES.unknown
          const Icon = style.Icon
          const title = t(CHECK_TITLE_KEYS[check.id] ?? check.id)
          return (
            <li
              key={check.id}
              className={`rounded-card border-2 bg-surface p-4 shadow-sm ${style.border}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-lg tracking-[-0.04em] text-ink">
                  {title}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${style.pill}`}
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                  {t(
                    STATUS_LABEL_KEYS[check.status] ??
                      STATUS_LABEL_KEYS.unknown,
                  )}
                </span>
              </div>
              <div className="mt-2 text-ink">
                <CheckMessage check={check} t={t} />
              </div>
              <SourceLine
                source={check.source}
                checkedOn={check.checkedOn}
                label={title}
                t={t}
                lang={lang}
              />
            </li>
          )
        })}
      </ul>

      {manualSpecs.length > 0 && (
        <section
          className="card mt-6"
          aria-labelledby="photo-manual-heading"
        >
          <h3
            id="photo-manual-heading"
            className="font-display text-xl tracking-[-0.04em] text-ink"
          >
            {t('Look at your photo yourself')}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-secondary">
            {t(
              'These official rules cannot be checked automatically. Compare them with your photo before uploading or pasting it.',
            )}
          </p>
          {lang === 'hi' && (
            <p className="mt-2 text-xs leading-relaxed text-secondary">
              {t(
                'Official rule text is shown in English as published by the source.',
              )}
            </p>
          )}
          <ul className="mt-4 space-y-2">
            {manualSpecs.map((spec) => (
              <li
                key={spec.id}
                className="rounded-field border border-hairline bg-surface-muted p-3"
              >
                <p lang="en" className="text-sm font-medium text-ink">
                  {spec.label}
                </p>
                <p
                  lang="en"
                  className="mt-0.5 text-sm leading-relaxed text-ink"
                >
                  {spec.value}
                </p>
                <SourceLine
                  source={spec.source}
                  checkedOn={spec.checkedOn}
                  label={spec.label}
                  t={t}
                  lang={lang}
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {unverified.length > 0 && (
        <section
          className="mt-6 rounded-card border border-warn/40 bg-warn-tint p-4"
          aria-labelledby="photo-unverified-heading"
        >
          <h3
            id="photo-unverified-heading"
            className="font-display text-lg tracking-[-0.04em] text-ink"
          >
            {t('Not verified')}
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-secondary">
            {t(
              'These items could not be verified from official sources. Check the official website before uploading.',
            )}
          </p>
          <ul className="mt-3 space-y-3">
            {unverified.map((item) => (
              <li key={item.id}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p lang="en" className="text-sm font-medium text-ink">
                    {item.label}
                  </p>
                  <span className="badge-warn shrink-0">
                    {t('Not verified')}
                  </span>
                </div>
                {item.note && (
                  <p
                    lang="en"
                    className="mt-1 text-xs leading-relaxed text-secondary"
                  >
                    {item.note}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="mt-4 text-sm text-secondary">
        {t('This only checks the photo on this device. It is not official approval.')}
      </p>
      <p className="mt-1 text-sm text-secondary">
        {t('Results stay in this tab’s memory only and are cleared when you refresh.')}
      </p>
    </section>
  )
}

export default PhotoResult
