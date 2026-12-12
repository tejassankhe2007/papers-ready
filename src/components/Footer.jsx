import { useLanguage } from '../i18n/useLanguage.js'

function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white print:hidden">
      <div className="container-page flex flex-col gap-2 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>{t('footer.tagline')}</p>
        <p>{t('footer.disclaimer')}</p>
      </div>
    </footer>
  )
}

export default Footer
