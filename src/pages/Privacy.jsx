import { Info } from 'lucide-react'
import { Link } from 'react-router-dom'
import Callout from '../components/Callout.jsx'
import PageHeader from '../components/PageHeader.jsx'
import { useLanguage } from '../language.js'

function Privacy() {
  const { t } = useLanguage()
  return (
    <div className="bg-page">
      <PageHeader
        title={t('Privacy and disclaimer')}
        description={t(
          'A guidance tool, not an official service. Here is exactly what stays in your browser and what does not.',
        )}
        breadcrumbs={[{ label: t('Home'), to: '/' }, { label: t('Privacy') }]}
      />

      <div className="container-narrow py-10 sm:py-14">
        <Callout
          variant="official"
          title={t('The short version')}
          className="animate-pop [animation-duration:300ms]"
        >
          <p>
            {t(
              'Your answers stay in the link and your ticks stay in this browser. There is no account, no upload and no analytics script.',
            )}
          </p>
        </Callout>

        <div className="mt-8 rounded-card border border-hairline bg-surface p-6 shadow-sm sm:p-8">
          <section aria-labelledby="store-heading" data-reveal>
            <h2 id="store-heading" className="font-display text-xl tracking-[-0.04em]">
              {t('What we store')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {t(
                'Nothing is stored on a server. Two small things are saved in your browser’s local storage so the page keeps working after a refresh:',
              )}
            </p>
            <dl className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-ink">
                  {t('Ticked documents')}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-secondary">
                  {t(
                    'Saved under a key that includes the service and your answers, so a different answer set keeps a separate list.',
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-ink">
                  {t('Language choice')}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-secondary">
                  {t(
                    'Remembered as the language setting you picked for your next visit.',
                  )}
                </dd>
              </div>
            </dl>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {t(
                'We do not use cookies, advertising scripts or third-party analytics. Clearing your browser data removes the saved ticks and language choice.',
              )}
            </p>
          </section>

          <section
            className="mt-8 border-t border-hairline pt-8"
            aria-labelledby="share-heading"
            data-reveal
            style={{ '--d': '60ms' }}
          >
            <h2 id="share-heading" className="font-display text-xl tracking-[-0.04em]">
              {t('Share links')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {t(
                'A share link contains only your answers, never documents or personal files. Anyone with the link sees the same checklist, but your ticks are not included.',
              )}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {t(
                'Treat the link like any other URL: it shows the options you chose, such as application type or age group.',
              )}
            </p>
          </section>

          <section
            className="mt-8 border-t border-hairline pt-8"
            aria-labelledby="disclaimer-heading"
            data-reveal
            style={{ '--d': '120ms' }}
          >
            <h2
              id="disclaimer-heading"
              className="font-display text-xl tracking-[-0.04em]"
            >
              {t('Disclaimer')}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {t(
                'This is guidance, not legal advice. Always confirm fees, forms and document rules on the official website before you visit an office.',
              )}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-secondary">
              {t('Read')}{' '}
              <Link to="/sources" className="link">
                {t('how sources and dates are checked')}
              </Link>
              .
            </p>
            <p className="mt-1 text-sm leading-relaxed text-secondary">
              {t('See')}{' '}
              <Link to="/how-it-works" className="link">
                {t('the full method')}
              </Link>
              .
            </p>
          </section>
        </div>

        <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-secondary" data-reveal>
          <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
          {t(
            'Papers Ready is an independent hackathon project, not a government service.',
          )}
        </p>
      </div>
    </div>
  )
}

export default Privacy
