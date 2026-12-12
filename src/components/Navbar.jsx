import { Link, NavLink } from 'react-router-dom'
import { FileCheck2 } from 'lucide-react'
import { useLanguage } from '../i18n/useLanguage.js'

const linkBase =
  'inline-flex min-h-touch items-center rounded-lg px-3 text-sm font-semibold transition-colors'

function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage()
  const options = [
    { value: 'en', label: 'EN', lang: 'en', name: t('common.english') },
    { value: 'hi', label: 'हिंदी', lang: 'hi', name: t('common.hindi') },
  ]

  return (
    <div
      role="group"
      aria-label={t('common.language')}
      className="flex shrink-0 items-center gap-0.5 rounded-xl border border-slate-300 bg-slate-50 p-0.5"
    >
      {options.map((option) => {
        const isActive = language === option.value
        return (
          <button
            key={option.value}
            type="button"
            lang={option.lang}
            aria-label={option.name}
            aria-pressed={isActive}
            onClick={() => setLanguage(option.value)}
            className={`inline-flex min-h-touch min-w-touch items-center justify-center whitespace-nowrap rounded-lg px-2.5 text-sm font-semibold transition-colors ${
              isActive
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:bg-white hover:text-primary'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

function Navbar() {
  const { t } = useLanguage()

  return (
    <header className="border-b border-slate-200 bg-white print:hidden">
      <nav
        aria-label={t('common.mainNavigation')}
        className="container-page flex flex-wrap items-center justify-between gap-x-2 gap-y-1 py-2"
      >
        <Link
          to="/"
          className="inline-flex min-h-touch items-center gap-2 rounded-lg text-primary"
        >
          <FileCheck2 aria-hidden="true" className="h-6 w-6" />
          <span className="font-display text-lg font-bold">Papers Ready</span>
        </Link>

        <div className="ml-auto flex flex-wrap items-center justify-end gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-primary-light text-primary' : 'text-slate-600 hover:text-primary'}`
            }
          >
            {t('common.home')}
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-primary-light text-primary' : 'text-slate-600 hover:text-primary'}`
            }
          >
            {t('common.about')}
          </NavLink>
          <LanguageToggle />
        </div>
      </nav>
    </header>
  )
}

export default Navbar
