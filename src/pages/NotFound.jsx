import { FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../language.js'

function NotFound() {
  const { t } = useLanguage()
  return (
    <div className="container-page flex py-20 sm:py-28">
      <div className="mx-auto w-full max-w-lg animate-pop rounded-panel border border-hairline bg-surface p-8 text-center shadow-sm [animation-duration:300ms]">
        <span className="mx-auto flex h-14 w-14 animate-float items-center justify-center rounded-box bg-surface-muted text-ink">
          <FileQuestion aria-hidden="true" className="h-7 w-7" />
        </span>
        <h1 className="mt-5 text-display-sm">
          {t("We couldn't find that page")}
        </h1>
        <p className="mt-2 text-secondary">
          {t('The link may be wrong, or the page may have moved.')}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/services" className="btn-primary">
            {t('Go to services')}
          </Link>
          <Link to="/" className="btn-secondary">
            {t('Go home')}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFound
