import { useCallback, useRef, useState } from 'react'
import { FileCheck2, Menu } from 'lucide-react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import LanguageToggle from './LanguageToggle.jsx'
import MobileDrawer from './MobileDrawer.jsx'
import useScrollState from '../hooks/useScrollState.js'
import { useLanguage } from '../language.js'

const navLinks = [
  { to: '/services', label: 'Services' },
  { to: '/details-check', label: 'common.detailsCheck' },
  { to: '/photo-check', label: 'common.photoCheck' },
  { to: '/fix-guide', label: 'common.fixGuide' },
  { to: '/how-it-works', label: 'How it works' },
  { to: '/sources', label: 'Sources' },
  { to: '/about', label: 'About' },
]

const drawerLinks = [{ to: '/', label: 'Home', end: true }, ...navLinks]

function Navbar() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const scrolled = useScrollState(48)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const menuButtonRef = useRef(null)

  // The home hero is a full-bleed photo, so the bar sits on it in white until
  // the page moves.
  const overlay = pathname === '/' && !scrolled

  const closeDrawer = useCallback(({ restoreFocus = true } = {}) => {
    setDrawerOpen(false)
    if (restoreFocus) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus())
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ease-gsd print:hidden ${
        overlay
          ? 'border-transparent bg-transparent'
          : 'border-hairline bg-surface/85 backdrop-blur-xl'
      } ${scrolled ? 'shadow-lift' : ''}`}
    >
      <nav
        aria-label={t('Main navigation')}
        className={`container-page flex items-center justify-between gap-4 transition-[height] duration-300 ease-gsd ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        <Link
          to="/"
          className={`inline-flex min-h-touch items-center gap-2 rounded-pill transition-colors duration-300 ease-gsd ${
            overlay ? 'text-on-ink' : 'text-ink'
          }`}
          aria-label={t('Papers Ready, home')}
        >
          <span className="relative inline-flex">
            <FileCheck2 aria-hidden="true" className="h-6 w-6" />
            <span
              className={`absolute -right-1.5 -top-1 h-2 w-2 rounded-full bg-lime ${
                overlay ? '' : 'ring-2 ring-surface'
              }`}
            />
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
                    ? `${overlay ? 'text-on-ink' : 'text-ink'} after:absolute after:bottom-1.5 after:left-3.5 after:right-3.5 after:h-0.5 after:origin-left after:animate-[nav-dot_250ms_cubic-bezier(0.12,0.23,0,0.99)] after:rounded-full after:bg-lime`
                    : overlay
                      ? 'text-on-ink/80 hover:bg-white/10 hover:text-on-ink'
                      : 'text-secondary hover:bg-surface-muted hover:text-ink'
                }`
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <LanguageToggle
            className="hidden sm:inline-flex"
            onDark={overlay}
          />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={t('Open menu')}
            aria-expanded={drawerOpen}
            aria-controls="mobile-menu"
            className={`inline-flex min-h-touch min-w-touch items-center justify-center rounded-pill transition-colors duration-300 ease-gsd lg:hidden ${
              overlay
                ? 'text-on-ink hover:bg-white/10'
                : 'text-ink hover:bg-surface-muted'
            }`}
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
