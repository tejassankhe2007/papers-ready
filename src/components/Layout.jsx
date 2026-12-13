import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import useReveal from '../hooks/useReveal.js'

function Layout() {
  const { pathname } = useLocation()
  useReveal(pathname)

  // Pages with a fixed mobile action bar need extra space under the footer so
  // the last legal row can scroll clear of the bar.
  const bottomBarClass = /^\/task\/[^/]+\/checklist$/.test(pathname)
    ? 'max-lg:pb-28'
    : /^\/task\/[^/]+$/.test(pathname)
      ? 'max-lg:pb-24'
      : ''

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-flex focus:min-h-touch focus:animate-slide-down focus:items-center focus:rounded-pill focus:bg-lime focus:px-5 focus:text-sm focus:font-medium focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        <Outlet />
      </main>
      <Footer bottomBarClass={bottomBarClass} />
    </div>
  )
}

export default Layout
