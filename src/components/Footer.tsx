import { motion, useMotionValue, useScroll, useTransform, type MotionValue } from 'motion/react'
import { ArrowUp, ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { links, nav } from '../data/site'
import { scrollToTopSmooth } from '../lib/scroll'
import { FlagRule } from './FlagRule'
import { Logo } from './Logo'

const year = new Date().getFullYear()
const wordmark = [...'Reset. Restore. Rebuild.']

// Only pin the footer beneath the page when the whole thing fits on screen.
const pinned = '[@media(min-width:1024px)_and_(min-height:760px)]:sticky [@media(min-width:1024px)_and_(min-height:760px)]:bottom-0'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reveal = useRevealProgress(ref)
  const contentY = useTransform(reveal, [0, 1], [120, 0])
  const contentOpacity = useTransform(reveal, [0, 0.6], [0.2, 1])

  return (
    <footer ref={ref} className={`grain relative overflow-hidden bg-ink text-white ${pinned}`}>
      <FlagRule className="opacity-90" />
      <motion.div style={{ y: contentY, opacity: contentOpacity }}>
        <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8">
          <div className="grid gap-12 border-b border-white/10 pb-16 md:grid-cols-12">
            <div className="md:col-span-5">
              <Logo />
              <p className="mt-6 max-w-sm text-white/60">
                Together, we can restore integrity, rebuild our institutions, and reset our nation’s course toward
                prosperity and justice.
              </p>
              <button
                type="button"
                onClick={scrollToTopSmooth}
                className="group mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white/80 hover:text-white"
              >
                <span className="relative flex size-11 items-center justify-center overflow-hidden rounded-full border border-white/20 transition-colors duration-300 group-hover:border-leaf group-hover:bg-leaf group-hover:text-forest-950">
                  <ArrowUp className="size-4 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-[150%]" />
                  <ArrowUp className="absolute size-4 translate-y-[150%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-y-0" />
                </span>
                Back to top
              </button>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">Explore</h3>
              <ul className="mt-5 space-y-3">
                {[...nav, { label: 'Join the Movement', to: '/join' }].map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-white/80 transition-colors hover:text-leaf">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">Follow</h3>
              <ul className="mt-5 space-y-3">
                {[
                  { label: 'X / Twitter', href: links.twitter },
                  { label: 'YouTube', href: links.youtube },
                  { label: 'Donate', href: links.donate },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1 text-white/80 transition-colors hover:text-leaf"
                    >
                      {item.label}
                      <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">Headquarters</h3>
              <ul className="mt-5 space-y-3 text-white/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-sun" />
                  {links.address}
                </li>
                <li>
                  <a href={`tel:${links.phone}`} className="flex gap-3 hover:text-leaf">
                    <Phone className="mt-0.5 size-4 shrink-0 text-sun" />
                    {links.phoneLabel}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <p
          aria-hidden
          className="font-display text-outline overflow-hidden px-4 pt-6 text-center text-[10vw] leading-[0.95] font-semibold whitespace-nowrap text-white/30 select-none"
        >
          {wordmark.map((ch, i) => (
            <Letter key={i} reveal={reveal} index={i}>
              {ch}
            </Letter>
          ))}
        </p>

        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-8 text-sm text-white/40 sm:flex-row sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} David Maraga Presidential Campaign. All rights reserved.</p>
          <p>Made for Kenya 🇰🇪</p>
        </div>
      </motion.div>
    </footer>
  )
}

function Letter({ children, reveal, index }: { children: string; reveal: MotionValue<number>; index: number }) {
  // Staggered so the last letter lands just before the end of the scroll.
  const start = 0.25 + index * (0.38 / wordmark.length)
  const y = useTransform(reveal, [start, start + 0.35], ['105%', '0%'])
  return (
    <motion.span style={{ y }} className="inline-block whitespace-pre">
      {children}
    </motion.span>
  )
}

/** 0 when the footer's top edge reaches the bottom of the page's scroll range, 1 at the very end. */
function useRevealProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollY } = useScroll()
  const start = useMotionValue(0)
  const end = useMotionValue(1)

  useEffect(() => {
    const measure = () => {
      const el = ref.current
      if (!el) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      end.set(Math.max(1, max))
      start.set(Math.max(0, max - el.offsetHeight))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [ref, start, end])

  return useTransform([scrollY, start, end], ([y, s, e]: number[]) => Math.min(1, Math.max(0, (y - s) / (e - s || 1))))
}
