import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { FileCheck2, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import LanguageToggle from './LanguageToggle.jsx'
import { useLanguage } from '../language.js'

function MobileDrawer({ open, onClose, links }) {
  const { t } = useLanguage()
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const panel = panelRef.current
    const getFocusable = () =>
      Array.from(
        panel?.querySelectorAll('a[href], button:not([disabled])') ?? [],
      )

    getFocusable()[0]?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const items = getFocusable()
      if (items.length === 0) return

      const first = items[0]
      const last = items[items.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // If the viewport grows past the drawer breakpoint while it is open, close
    // it so the body scroll lock is always released.
    const desktop = window.matchMedia('(min-width: 1024px)')
    function handleDesktop(event) {
      if (event.matches) onClose()
    }
    desktop.addEventListener('change', handleDesktop)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleDesktop)
      document.body.style.overflow = previousOverflow
    }
  }, [open, onClose])

  if (!open) return null

  // Render outside the sticky header. The header gets `backdrop-filter` once
  // the page scrolls, and a filtered ancestor becomes the containing block for
  // `position: fixed` children — which collapsed the drawer to the header's
  // height on mobile. A portal keeps it anchored to the viewport.
  return createPortal(
    <div className="fixed inset-0 z-[70] overflow-hidden lg:hidden">
      <button
        type="button"
        aria-label={t('Close menu')}
        onClick={onClose}
        className="absolute inset-0 h-full w-full animate-fade-in touch-none bg-ink/40 backdrop-blur-sm [animation-duration:300ms]"
      />

      <div
        ref={panelRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t('Main menu')}
        style={{
          paddingTop: 'max(1.25rem, env(safe-area-inset-top))',
          paddingBottom: 'max(2rem, env(safe-area-inset-bottom))',
        }}
        className="absolute right-0 top-0 flex h-full w-[min(20rem,86vw)] animate-drawer-in flex-col overflow-y-auto overscroll-contain border-l border-hairline bg-surface px-6 shadow-panel"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 text-ink">
            <span className="relative inline-flex">
              <FileCheck2 aria-hidden="true" className="h-5 w-5" />
              <span className="absolute -right-1 -top-0.5 h-1.5 w-1.5 rounded-full bg-lime" />
            </span>
            <span className="font-display text-base">Papers Ready</span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('Close menu')}
            className="inline-flex min-h-touch min-w-touch items-center justify-center rounded-pill text-ink transition-colors duration-300 ease-gsd hover:bg-surface-muted"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label={t('Mobile navigation')} className="mt-8 flex flex-col">
          {links.map((link, index) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              style={{ '--i': index }}
              className={({ isActive }) =>
                `drawer-link flex min-h-[56px] items-center border-b border-hairline pl-3 text-base transition-colors duration-300 ease-gsd ${
                  isActive
                    ? 'border-l-4 border-l-lime bg-surface-muted pl-2 text-ink'
                    : 'text-secondary hover:bg-surface-muted hover:text-ink'
                }`
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <p className="text-xs text-muted">{t('Language')}</p>
          <LanguageToggle className="mt-2" />
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default MobileDrawer
