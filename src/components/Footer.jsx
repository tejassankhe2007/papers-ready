import { FileCheck2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { taskCatalog } from '../data/taskCatalog.js'
import tasks from '../data/tasks.json'
import { useLanguage } from '../language.js'
import { formatDate } from '../utils/format.js'

const latestVerified = tasks
  .map((task) => task.lastVerified)
  .filter(Boolean)
  .sort()
  .at(-1)

const serviceLinks = taskCatalog
  .filter((task) => task.available)
  .slice(0, 5)

function Footer({ bottomBarClass = '' }) {
  const { lang, t } = useLanguage()
  return (
    <footer className="on-dark border-t border-on-ink/10 bg-ink-deep print:hidden">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div data-reveal>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-on-ink"
            aria-label={t('Papers Ready, home')}
          >
            <span className="relative inline-flex">
              <FileCheck2 aria-hidden="true" className="h-6 w-6" />
              <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-lime" />
            </span>
            <span className="font-display text-lg tracking-[-0.05em]">
              Papers Ready
            </span>
          </Link>
          <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-on-ink-muted">
            {t(
              'Answer a few questions and get the exact document checklist for Indian government services.',
            )}
          </p>
          <p className="mt-3 text-xs text-on-ink-muted/70">
            {t('Guidance tool, not an official service.')}
          </p>
        </div>

        <nav aria-label={t('Services')} data-reveal style={{ '--d': '60ms' }}>
          <h2 className="text-sm font-medium text-on-ink">{t('Services')}</h2>
          <ul className="mt-4 space-y-2.5">
            {serviceLinks.map((task) => (
              <li key={task.id}>
                <Link
                  to={`/task/${task.id}`}
                  className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
                >
                  {lang === 'hi' ? (task.nameHi ?? task.name) : task.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t('Learn')} data-reveal style={{ '--d': '120ms' }}>
          <h2 className="text-sm font-medium text-on-ink">{t('Learn')}</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                to="/how-it-works"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('How it works')}
              </Link>
            </li>
            <li>
              <Link
                to="/details-check"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('common.detailsCheck')}
              </Link>
            </li>
            <li>
              <Link
                to="/photo-check"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('common.photoCheck')}
              </Link>
            </li>
            <li>
              <Link
                to="/fix-guide"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('common.fixGuide')}
              </Link>
            </li>
            <li>
              <Link
                to="/sources"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('Sources')}
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('About')}
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t('Legal')} data-reveal style={{ '--d': '180ms' }}>
          <h2 className="text-sm font-medium text-on-ink">{t('Legal')}</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                to="/privacy"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                {t('Privacy and disclaimer')}
              </Link>
            </li>
            <li>
              <a
                href="https://github.com/tejassankhe2007/papers-ready"
                target="_blank"
                rel="noreferrer"
                className="text-sm text-on-ink-muted transition-colors duration-300 ease-gsd hover:text-on-ink"
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-on-ink/10">
        <div className={`container-page flex flex-col gap-2 py-5 text-xs text-on-ink-muted/80 sm:flex-row sm:items-center sm:justify-between ${bottomBarClass}`}>
          <p>{t('© 2026 Papers Ready. Built for Rack It Up 2026.')}</p>
          <p>
            {latestVerified
              ? `${t('Data last verified')} ${formatDate(latestVerified)}.`
              : t('Always confirm details on the official website.')}
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
