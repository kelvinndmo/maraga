import { Menu, Search, X } from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { links, nav } from '../data/site'
import { openSearch } from '../lib/search'
import { Logo } from './Logo'

// The logo already links home, so the desktop bar skips "Home".
const desktopNav = nav.filter((item) => item.to !== '/')

export function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/10 bg-white">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:gap-6 sm:px-6 lg:px-8" aria-label="Main">
        <Link to="/" aria-label="Maraga 2027 home">
          <Logo tone="dark" className="origin-left max-sm:scale-90" />
        </Link>

        <ul className="hidden h-full items-stretch gap-7 lg:flex">
          {desktopNav.map((item) => (
            <li key={item.to} className="flex">
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center border-b-2 pt-0.5 text-[0.95rem] font-medium transition-colors ${
                    isActive ? 'border-brand text-ink' : 'border-transparent text-ink/70 hover:text-ink'
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="flex size-10 items-center justify-center rounded-md text-ink/70 transition-colors hover:bg-ink/5 hover:text-ink"
          >
            <Search className="size-5" />
          </button>
          <Link
            to="/join"
            className="hidden rounded-md border border-ink/25 px-4 py-2 text-sm font-semibold transition-colors hover:bg-ink/5 sm:block"
          >
            Volunteer
          </Link>
          <a
            href={links.donate}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-sun px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-sun-soft"
          >
            Donate
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="flex size-10 items-center justify-center rounded-md text-ink hover:bg-ink/5 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-white px-4 pt-2 pb-6 sm:px-6 lg:hidden">
          <ul>
            {[...nav, { label: 'Volunteer', to: '/join' }].map((item) => (
              <li key={item.to} className="border-b border-ink/10">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `block py-3.5 text-lg font-medium ${isActive ? 'text-brand' : 'text-ink'}`}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">
            {links.address} ·{' '}
            <a href={`tel:${links.phone}`} className="underline underline-offset-2">
              {links.phoneLabel}
            </a>
          </p>
        </div>
      )}
    </header>
  )
}
