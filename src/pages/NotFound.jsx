import { Link } from 'react-router-dom'
import { FileQuestion } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

function NotFound() {
  const { t } = useLanguage()

  return (
    <div className="container-page flex flex-col items-center py-16 text-center">
      <FileQuestion aria-hidden="true" className="h-12 w-12 text-primary" />
      <h1 className="mt-4 font-display text-2xl font-bold text-primary sm:text-3xl">
        {t('notFound.title')}
      </h1>
      <p className="mt-3 max-w-md text-slate-600">{t('notFound.body')}</p>
      <Link to="/" className="btn-primary mt-6">
        {t('notFound.home')}
      </Link>
    </div>
  )
}

export default NotFound
