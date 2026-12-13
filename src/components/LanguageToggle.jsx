import { useLanguage } from '../language.js'

function LanguageToggle({ className = '', onDark = false }) {
  const { lang, setLang, t } = useLanguage()

  return (
    <div
      className={`inline-flex items-center rounded-pill border p-0.5 ${
        onDark ? 'border-on-ink/25' : 'border-hairline'
      } ${className}`}
      role="group"
      aria-label={t('Language')}
    >
      {[
        { value: 'en', label: 'EN', title: 'English' },
        { value: 'hi', label: 'हिं', title: 'हिंदी' },
      ].map((option) => {
        const active = lang === option.value
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setLang(option.value)}
            aria-pressed={active}
            title={option.title}
            className={`min-h-touch rounded-pill px-3 text-xs font-medium tracking-[-0.02em] transition-colors duration-300 ease-gsd ${
              active
                ? onDark
                  ? 'bg-on-ink text-ink'
                  : 'bg-ink text-on-ink'
                : onDark
                  ? 'text-on-ink/75 hover:text-on-ink'
                  : 'text-secondary hover:text-ink'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}

export default LanguageToggle
