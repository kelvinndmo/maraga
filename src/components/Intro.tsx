import { AnimatePresence, animate, motion } from 'motion/react'
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { images } from '../data/site'
import { IntroContext } from '../lib/intro'
import { easeInOutQuart, easeOutExpo } from '../lib/motion'
import { lockScroll } from '../lib/scroll'

const STORAGE_KEY = 'maraga-intro-seen'

function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== '1'
  } catch {
    return true
  }
}

export function IntroProvider({ children }: { children: ReactNode }) {
  const [done, setDone] = useState(() => !shouldPlayIntro())

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Storage can be unavailable (private mode); the intro just plays again next time.
    }
    setDone(true)
  }, [])

  return (
    <IntroContext.Provider value={done}>
      {children}
      <AnimatePresence>{!done && <Preloader onDone={finish} />}</AnimatePresence>
    </IntroContext.Provider>
  )
}

const words = ['Reset.', 'Restore.', 'Rebuild.']
const MIN_DURATION = 2.1
const MAX_WAIT_MS = 4000

/**
 * The sun rises over the hills while the slogan cycles and a counter runs to 100.
 * Finishes once the minimum time has passed and fonts plus the hero portrait are ready.
 */
function Preloader({ onDone }: { onDone: () => void }) {
  const countRef = useRef<HTMLSpanElement>(null)
  const [word, setWord] = useState(0)

  useEffect(() => {
    lockScroll(true)
    let cancelled = false

    const portrait = new Image()
    portrait.src = images.portrait
    const assets = Promise.race([
      Promise.all([document.fonts.ready, portrait.decode().catch(() => undefined)]),
      new Promise((r) => setTimeout(r, MAX_WAIT_MS)),
    ])
    const counted = new Promise<void>((resolve) => {
      animate(0, 100, {
        duration: MIN_DURATION,
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (v) => {
          if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, '0')
        },
        onComplete: resolve,
      })
    })
    const ticker = setInterval(() => setWord((w) => Math.min(w + 1, words.length - 1)), (MIN_DURATION * 1000) / 3.2)

    Promise.all([counted, assets]).then(() => {
      if (!cancelled) onDone()
    })

    return () => {
      cancelled = true
      clearInterval(ticker)
      lockScroll(false)
    }
  }, [onDone])

  return (
    <motion.div className="fixed inset-0 z-[100]" exit={{ pointerEvents: 'none' }} aria-label="Loading" role="status">
      {/* Red layer trails the green one on the way out */}
      <motion.div
        className="absolute inset-0 bg-sun"
        exit={{ y: '-100%', transition: { duration: 0.95, ease: easeInOutQuart, delay: 0.12 } }}
      />
      <motion.div
        className="grain absolute inset-0 flex flex-col justify-between overflow-hidden bg-forest-950 p-6 text-white sm:p-10"
        exit={{ y: '-100%', transition: { duration: 0.95, ease: easeInOutQuart } }}
      >
        <div className="flex justify-between text-[0.7rem] font-semibold tracking-[0.25em] text-white/45 uppercase">
          <span>Maraga ’27</span>
          <span>Presidential Campaign</span>
        </div>

        <div className="flex flex-col items-center">
          <svg viewBox="0 0 200 110" className="w-44 sm:w-60" aria-hidden>
            <motion.circle
              cx="100"
              cy="58"
              r="32"
              fill="#e5412f"
              initial={{ y: 70 }}
              animate={{ y: 0 }}
              transition={{ duration: MIN_DURATION, ease: easeOutExpo, delay: 0.15 }}
            />
            <motion.path
              d="M0 78c32-20 66-24 100-12s68 13 100 3v41H0z"
              fill="#3fae5a"
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: easeOutExpo }}
            />
            <motion.path
              d="M0 92c36-18 72-19 106-7s64 11 94 3v22H0z"
              fill="#1f8a45"
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.08 }}
            />
          </svg>

          <div className="font-display relative mt-6 h-[1.15em] overflow-hidden text-6xl font-semibold sm:text-8xl">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={word}
                className={`block ${word === 2 ? 'text-leaf' : ''}`}
                variants={{
                  hidden: { y: '100%', fontVariationSettings: "'wght' 200, 'wdth' 75" },
                  show: { y: '0%', fontVariationSettings: "'wght' 600, 'wdth' 100" },
                  exit: { y: '-100%', fontVariationSettings: "'wght' 800, 'wdth' 75" },
                }}
                initial="hidden"
                animate="show"
                exit="exit"
                transition={{ duration: 0.55, ease: easeOutExpo }}
              >
                {words[word]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-end justify-between gap-6">
          <p className="max-w-[14rem] text-sm text-white/50">Restoring integrity. Rebuilding Kenya.</p>
          <span ref={countRef} className="font-display text-6xl leading-none font-semibold tabular-nums sm:text-8xl">
            000
          </span>
        </div>

        <motion.span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-gradient-to-r from-brand-bright via-leaf to-sun"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: MIN_DURATION, ease: [0.65, 0, 0.35, 1] }}
        />
      </motion.div>
    </motion.div>
  )
}
