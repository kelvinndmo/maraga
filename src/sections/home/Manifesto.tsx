import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { useRef, useState } from 'react'
import { easeOutExpo, riseVariable } from '../../lib/motion'

// Each step pairs a line from the campaign's own slogan with its published positions.
const steps = [
  {
    word: 'Reset',
    title: 'Reset our nation’s course toward prosperity and justice.',
    body: 'Public debt has climbed from 1.77 trillion shillings at the end of the Kibaki administration to nearly 13 trillion. Kenya must live within its means, cut waste and vanity projects, and end corruption once and for all.',
    source: 'State of the Nation, June 2026',
  },
  {
    word: 'Restore',
    title: 'Restore integrity — and the Constitution we gave ourselves.',
    body: 'Sovereignty does not rest with the President, Parliament or the Judiciary. Article 1 is unambiguous: sovereign power belongs to the people of Kenya.',
    source: 'This Republic Still Belongs to You, May 2026',
  },
  {
    word: 'Rebuild',
    title: 'Rebuild our institutions around Kenya’s young people.',
    body: 'Our youth are not hustlers — they are wealth creators. Equip them for leadership, invention and ownership of Kenya’s destiny, beyond survival and dependency.',
    source: 'The Courage to Rebuild Kenya, November 2025',
  },
]

/**
 * Pinned for three screens of scrolling. The giant word swaps at each third while
 * the sun rises over the hills — from first light at "Reset" to full day at "Rebuild".
 */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [step, setStep] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    setStep(Math.min(steps.length - 1, Math.max(0, Math.floor(p * steps.length))))
  })

  const sunY = useTransform(scrollYProgress, [0, 1], ['62%', '-8%'])
  const sunScale = useTransform(scrollYProgress, [0, 1], [0.8, 1.08])
  const glow = useTransform(scrollYProgress, [0, 1], [0.15, 0.55])
  const hillBack = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])
  const hillFront = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const current = steps[step]

  return (
    <section ref={ref} className="relative h-[320vh] bg-paper" aria-label="Reset, Restore, Rebuild">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden">
        {/* Sunrise */}
        <motion.div
          aria-hidden
          style={{ y: sunY, scale: sunScale }}
          className="absolute top-[18%] left-[8%] aspect-square w-[min(80vw,38rem)] rounded-full bg-[radial-gradient(circle_at_42%_38%,#ff7a59,#e5412f_55%,#c3301f)] lg:left-[6%]"
        >
          <motion.div
            style={{ opacity: glow }}
            className="absolute inset-[-25%] -z-10 rounded-full bg-sun blur-[90px]"
          />
        </motion.div>
        <svg aria-hidden className="absolute inset-x-0 bottom-0 h-[26vh] w-full" viewBox="0 0 1440 260" preserveAspectRatio="none">
          <motion.path style={{ y: hillBack }} d="M0 120C240 40 520 30 760 90s460 70 680 10v160H0z" fill="#3fae5a" />
          <motion.path style={{ y: hillFront }} d="M0 170c280-60 560-70 820-25s420 45 620 5v110H0z" fill="#1f8a45" />
          <path d="M0 225c300-35 600-40 860-15s400 25 580 5v45H0z" fill="#134029" />
        </svg>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pt-28 pb-[24vh] sm:px-6 lg:px-8 lg:pt-32">
          {/* Progress */}
          <div className="flex items-center gap-4">
            <span className="text-xs font-semibold tracking-[0.14em] text-forest-950/60 uppercase">The mission</span>
            <div className="flex flex-1 gap-2 sm:max-w-xs">
              {steps.map((s, i) => (
                <Segment key={s.word} progress={scrollYProgress} index={i} count={steps.length} />
              ))}
            </div>
            <span className="font-display text-sm font-semibold tabular-nums text-forest-950">
              0{step + 1} <span className="text-forest-950/40">/ 0{steps.length}</span>
            </span>
          </div>

          <div className="grid flex-1 items-center gap-8 lg:grid-cols-12">
            {/* Giant word */}
            <div className="relative lg:col-span-7">
              <h2 className="font-display text-[clamp(4.5rem,17vw,13rem)] leading-[0.9] font-semibold text-forest-950">
                <span className="sr-only">{current.word}.</span>
                <span aria-hidden className="relative block h-[1em] overflow-hidden pb-[0.06em]">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={current.word}
                      className="absolute inset-x-0 top-0 block whitespace-nowrap"
                      initial="hidden"
                      animate="show"
                      exit="exit"
                      variants={{ show: { transition: { staggerChildren: 0.04 } }, exit: { transition: { staggerChildren: 0.02 } } }}
                    >
                      {[...current.word].map((ch, i) => (
                        <motion.span key={i} className="inline-block" variants={riseVariable}>
                          {ch}
                        </motion.span>
                      ))}
                      <motion.span className="inline-block text-sun" variants={riseVariable}>
                        .
                      </motion.span>
                    </motion.span>
                  </AnimatePresence>
                </span>
              </h2>
            </div>

            {/* Copy card */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.word}
                  initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                  className="rounded-[2rem] border border-white/60 bg-paper/80 p-7 shadow-[0_30px_80px_-40px_rgba(10,31,21,0.45)] backdrop-blur-xl sm:p-9"
                >
                  <h3 className="font-display text-2xl leading-tight font-semibold text-forest-950 sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted">{current.body}</p>
                  <p className="mt-6 flex items-center gap-3 text-sm font-medium text-brand">
                    <span className="h-px w-8 bg-sun" />
                    {current.source}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Segment({ progress, index, count }: { progress: MotionValue<number>; index: number; count: number }) {
  const scaleX = useTransform(progress, [index / count, (index + 1) / count], [0, 1])
  return (
    <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-forest-950/10">
      <motion.span style={{ scaleX }} className="absolute inset-0 origin-left rounded-full bg-forest-950" />
    </span>
  )
}
