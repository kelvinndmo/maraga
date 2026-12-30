import { AnimatePresence, motion, MotionConfig } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { CommandPalette } from './components/CommandPalette'
import { Cursor } from './components/Cursor'
import { Footer } from './components/Footer'
import { IntroProvider } from './components/Intro'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { easeInOutQuart, easeOutExpo, riseVariable } from './lib/motion'
import { initSmoothScroll, scrollToTop } from './lib/scroll'
import { countyBySlug } from './data/counties'
import { About } from './pages/About'
import { Counties } from './pages/Counties'
import { County } from './pages/County'
import { Home } from './pages/Home'
import { Issues } from './pages/Issues'
import { Join } from './pages/Join'
import { NotFound } from './pages/NotFound'
import { Pillars } from './pages/Pillars'
import { Press } from './pages/Press'

const pageNames: Record<string, string> = {
  '/': 'Home',
  '/about': 'About',
  '/issues': 'Issues',
  '/pillars': 'Pillars',
  '/counties': 'Counties',
  '/press': 'Press',
  '/join': 'Join us',
}

/** The name shown on the page-transition curtain. */
function pageName(pathname: string) {
  const county = pathname.startsWith('/counties/') ? countyBySlug(pathname.split('/')[2]) : undefined
  return county?.display ?? pageNames[pathname] ?? 'Not found'
}

export default function App() {
  useEffect(() => initSmoothScroll(), [])

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <IntroProvider>
          <ScrollProgress />
          <Navbar />
          <AnimatedRoutes />
          <CommandPalette />
          <Cursor />
        </IntroProvider>
      </BrowserRouter>
    </MotionConfig>
  )
}

function AnimatedRoutes() {
  const location = useLocation()
  // The entry the app was loaded on has key "default"; skip the curtain there so
  // the hero intro plays unobstructed on first paint.
  const curtain = location.key !== 'default'

  return (
    <AnimatePresence mode="wait" onExitComplete={scrollToTop}>
      <Page key={location.pathname} curtain={curtain} name={pageName(location.pathname)}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/pillars" element={<Pillars />} />
          <Route path="/counties" element={<Counties />} />
          <Route path="/counties/:slug" element={<County />} />
          <Route path="/press" element={<Press />} />
          <Route path="/join" element={<Join />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Page>
    </AnimatePresence>
  )
}

const covered = 'inset(0% 0% 0% 0%)'
const belowView = 'inset(100% 0% 0% 0%)'
const aboveView = 'inset(0% 0% 100% 0%)'

/**
 * Wraps each route. Leaving: a red then a green panel rise from the bottom. Arriving:
 * the destination's name rises in, then the green and red panels lift off the top.
 * The page sits on a rounded sheet above the footer, which is revealed beneath it.
 */
function Page({ children, curtain, name }: { children: ReactNode; curtain: boolean; name: string }) {
  return (
    <>
      <main>
        <div className="relative z-10 overflow-clip rounded-b-[2rem] bg-paper shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:rounded-b-[3rem]">
          {children}
        </div>
        <Footer />
      </main>

      {curtain && (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
          <motion.div
            className="absolute inset-0 bg-sun"
            initial={{ clipPath: covered }}
            animate={{ clipPath: aboveView, transition: { duration: 0.7, ease: easeInOutQuart, delay: 0.5 } }}
          />
          <motion.div
            className="absolute inset-0 flex items-center justify-center bg-forest-900"
            initial={{ clipPath: covered }}
            animate={{ clipPath: aboveView, transition: { duration: 0.7, ease: easeInOutQuart, delay: 0.4 } }}
          >
            <motion.span
              className="font-display block overflow-hidden pb-[0.06em] text-6xl font-semibold text-white sm:text-8xl"
              initial="hidden"
              animate="show"
              transition={{ staggerChildren: 0.03 }}
            >
              {[...name].map((ch, i) => (
                <motion.span key={i} className="inline-block whitespace-pre" variants={riseVariable}>
                  {ch}
                </motion.span>
              ))}
              <motion.span
                className="inline-block text-sun"
                variants={{ hidden: { scale: 0 }, show: { scale: 1, transition: { duration: 0.5, ease: easeOutExpo, delay: 0.2 } } }}
              >
                .
              </motion.span>
            </motion.span>
          </motion.div>
        </div>
      )}

      <div aria-hidden className="pointer-events-none fixed inset-0 z-[80]">
        <motion.div
          className="absolute inset-0 bg-sun"
          initial={{ clipPath: belowView }}
          animate={{ clipPath: belowView }}
          exit={{ clipPath: covered, transition: { duration: 0.5, ease: easeInOutQuart } }}
        />
        <motion.div
          className="absolute inset-0 bg-forest-900"
          initial={{ clipPath: belowView }}
          animate={{ clipPath: belowView }}
          exit={{ clipPath: covered, transition: { duration: 0.5, ease: easeInOutQuart, delay: 0.1 } }}
        />
      </div>
    </>
  )
}
