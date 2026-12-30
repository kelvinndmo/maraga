import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { links, nav } from '../data/site'
import { Search } from 'lucide-react'
import { useIntroDone } from '../lib/intro'
import { openSearch, shortcutLabel } from '../lib/search'
import { lockScroll } from '../lib/scroll'
import { easeInOutQuart, easeOutExpo } from '../lib/motion'
import { Logo } from './Logo'
import { RollText } from './RollText'

// The logo already links home, so the desktop bar skips "Home" to save room.
const desktopNav = nav.filter((item) => item.to !== '/')

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const introDone = useIntroDone()
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 40)
    setHidden(y > 240 && y > prev && !open)
  })

  // Close the mobile menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    lockScroll(open)
    return () => lockScroll(false)
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -110, opacity: 0 }}
        animate={{ y: hidden || !introDone ? -110 : 0, opacity: introDone ? 1 : 0 }}
        transition={{ duration: 0.8, ease: easeOutExpo }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4"
      >
        <nav
          className={`mx-auto flex max-w-7xl items-center justify-between rounded-full py-2 pr-2 pl-5 transition-all duration-500 ${
            scrolled || open
              ? 'border border-white/10 bg-forest-950/75 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl'
              : 'border border-transparent bg-transparent'
          }`}
          aria-label="Main"
        >
          <Link to="/" aria-label="Maraga 2027 home" className="relative z-10">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex" onMouseLeave={() => setHovered(null)}>
            {desktopNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onMouseEnter={() => setHovered(item.to)}
                  className={({ isActive }) =>
                    `relative block rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'text-forest-950' : 'text-white/80 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {/* Hover highlight glides between links */}
                      {hovered === item.to && !isActive && (
                        <motion.span
                          layoutId="nav-hover"
                          className="absolute inset-0 rounded-full bg-white/10"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        />
                      )}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 rounded-full bg-paper"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative">{item.label}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={openSearch}
              aria-label={`Search (${shortcutLabel})`}
              className="flex h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-sm text-white/70 transition-colors hover:border-white/40 hover:text-white"
            >
              <Search className="size-4" />
              <kbd className="hidden text-xs font-semibold text-white/45 xl:inline">{shortcutLabel}</kbd>
            </button>
            <Link
              to="/join"
              className="group inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-bright"
            >
              <RollText>Join the Movement</RollText>
            </Link>
            <a
              href={links.donate}
              target="_blank"
              rel="noreferrer"
              className="shine group inline-block rounded-full bg-sun px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sun-soft"
            >
              <RollText>Donate</RollText>
            </a>
          </div>

          <div className="relative z-10 flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="flex size-11 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <Search className="size-[1.1rem]" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="flex size-11 items-center justify-center rounded-full bg-white/10"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <span className="relative block h-3 w-5">
                <motion.span
                  className="absolute left-0 h-0.5 w-5 rounded bg-white"
                  animate={open ? { top: 5, rotate: 45 } : { top: 0, rotate: 0 }}
                  transition={{ duration: 0.4, ease: easeOutExpo }}
                />
                <motion.span
                  className="absolute left-0 h-0.5 w-5 rounded bg-white"
                  animate={open ? { top: 5, rotate: -45 } : { top: 10, rotate: 0 }}
                  transition={{ duration: 0.4, ease: easeOutExpo }}
                />
              </span>
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && <MobileMenu onClose={() => setOpen(false)} />}
      </AnimatePresence>
    </>
  )
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      className="grain fixed inset-0 z-40 flex flex-col justify-between overflow-hidden bg-forest-950 px-6 pt-28 pb-10 lg:hidden"
      initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
      animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
      exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
      transition={{ duration: 0.8, ease: easeInOutQuart }}
    >
      <motion.ul
        initial="hidden"
        animate="show"
        exit="hidden"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.25 } } }}
        className="space-y-1"
      >
        {[...nav, { label: 'Join', to: '/join' }].map((item) => (
          <li key={item.to} className="overflow-hidden">
            <motion.div
              variants={{
                hidden: { y: '100%' },
                show: { y: '0%', transition: { duration: 0.8, ease: easeOutExpo } },
              }}
            >
              <NavLink
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `font-display block py-1 text-5xl font-semibold ${isActive ? 'text-leaf' : 'text-white'}`
                }
              >
                {item.label}
              </NavLink>
            </motion.div>
          </li>
        ))}
      </motion.ul>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0, transition: { delay: 0.6, duration: 0.6 } }}
        exit={{ opacity: 0 }}
        className="space-y-4"
      >
        <a
          href={links.donate}
          target="_blank"
          rel="noreferrer"
          className="block rounded-full bg-sun py-4 text-center font-semibold text-white"
        >
          Donate to the campaign
        </a>
        <p className="text-center text-sm text-white/50">{links.address}</p>
      </motion.div>
    </motion.div>
  )
}
