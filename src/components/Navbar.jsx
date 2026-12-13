import { useRef, useState } from 'react'
import { FileCheck2, Menu } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import LanguageToggle from './LanguageToggle.jsx'
import MobileDrawer from './MobileDrawer.jsx'
import useScrollState from '../hooks/useScrollState.js'
import { useLanguage } from '../language.js'

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About' },
]

const drawerLinks = [{ to: '/', label: 'Home', end: true }, ...navLinks]

function Navbar() {
  const { t } = useLanguage()
  const scrolled = useScrollState(8)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const menuButtonRef = useRef(null)

  function closeDrawer({ restoreFocus = true } = {}) {
    setDrawerOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b border-hairline bg-surface/85 backdrop-blur-xl transition-shadow duration-300 ease-gsd print:hidden ${
        scrolled ? 'shadow-lift' : ''
      }`}
    >
      <nav
        aria-label={t('Main navigation')}
        className={`container-page flex items-center justify-between gap-4 transition-[height] duration-300 ease-gsd ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link
          to="/"
          className="inline-flex min-h-touch items-center gap-2 rounded-pill text-ink"
          aria-label={t('Papers Ready, home')}
        >
          <span className="relative inline-flex">
            <FileCheck2 aria-hidden="true" className="h-6 w-6" />
            <span className="absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-lime ring-2 ring-surface" />
          </span>
          <span className="font-display text-lg tracking-[-0.05em]">
            Papers Ready
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative inline-flex min-h-touch items-center rounded-pill px-3.5 text-sm tracking-[-0.02em] transition-colors duration-300 ease-gsd ${
                  isActive
                    ? 'text-ink after:absolute after:bottom-1.5 after:left-3.5 after:right-3.5 after:h-0.5 after:origin-left after:animate-[nav-dot_250ms_cubic-bezier(0.12,0.23,0,0.99)] after:rounded-full after:bg-lime'
                    : 'text-secondary hover:bg-surface-muted hover:text-ink'
                }`
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle className="hidden sm:inline-flex" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={t('Open menu')}
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu"
            className="inline-flex min-h-touch min-w-touch items-center justify-center rounded-pill text-ink transition-colors duration-300 ease-gsd hover:bg-surface-muted lg:hidden"
          >
            <Menu aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
      </nav>

      <MobileDrawer
        id="mobile-menu"
        open={drawerOpen}
        onClose={closeDrawer}
        links={drawerLinks}
      />
    </header>
  )
}

export default Navbar
