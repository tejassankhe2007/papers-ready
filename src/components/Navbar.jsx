import { Link, NavLink } from 'react-router-dom'
import { FileCheck2 } from 'lucide-react'

const linkBase =
  'inline-flex min-h-touch items-center rounded-lg px-3 text-sm font-semibold transition-colors'

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white print:hidden">
      <nav
        aria-label="Main navigation"
        className="container-page flex min-h-touch items-center justify-between gap-2 py-2"
      >
        <Link
          to="/"
          className="inline-flex min-h-touch items-center gap-2 rounded-lg text-primary"
        >
          <FileCheck2 aria-hidden="true" className="h-6 w-6" />
          <span className="font-display text-lg font-bold">Papers Ready</span>
        </Link>

        <div className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-primary-light text-primary' : 'text-slate-600 hover:text-primary'}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `${linkBase} ${isActive ? 'bg-primary-light text-primary' : 'text-slate-600 hover:text-primary'}`
            }
          >
            About
          </NavLink>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
