import {
  AnimatePresence,
  easeOut,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { Button } from '../../components/Button'
import { Eyebrow } from '../../components/Eyebrow'
import { SplitText } from '../../components/SplitText'
import { pillars, type Pillar } from '../../data/site'
import { easeOutExpo } from '../../lib/motion'

/*
 * Scroll choreography (progress through the pinned section):
 *   0.00–0.05  the Constitution (the foundation) settles into place
 *   0.05–0.56  the five pillars rise out of the ground one at a time
 *   0.60–0.70  the roof (Harambee) lowers onto them
 *   0.70–1.00  the finished temple holds; any pillar can be inspected
 */
const rise = pillars.map((_, i): [number, number] => [0.05 + i * 0.105, 0.05 + i * 0.105 + 0.085])
const ROOF: [number, number] = [0.6, 0.7]
const COMPLETE = 0.68

type Step = number // -1 before the first pillar, 0–4 the pillar rising, 5 complete

const stepAt = (p: number): Step => {
  if (p >= COMPLETE) return 5
  let s = -1
  rise.forEach(([start], i) => {
    if (p >= start + 0.025) s = i
  })
  return s
}

export function PillarsTemple() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const [step, setStep] = useState<Step>(-1)
  useMotionValueEvent(scrollYProgress, 'change', (p) => setStep(stepAt(p)))

  // A tap pins a pillar until the scroll moves on to the next stage.
  const [picked, setPicked] = useState<number | null>(null)
  const [lastStep, setLastStep] = useState(step)
  if (step !== lastStep) {
    setLastStep(step)
    setPicked(null)
  }
  const complete = step === 5
  const shown = picked ?? (step >= 0 && step < 5 ? step : null)

  const foundationY = useTransform(scrollYProgress, [0, 0.05], [40, 0])
  const foundationOpacity = useTransform(scrollYProgress, [0, 0.04], [0, 1])
  const roofY = useTransform(scrollYProgress, ROOF, ['-160%', '0%'], { ease: easeOut })
  const roofOpacity = useTransform(scrollYProgress, [ROOF[0], ROOF[0] + 0.03], [0, 1])
  const glow = useTransform(scrollYProgress, [0, 0.56, 0.72], [0.25, 0.45, 0.9])

  return (
    <section ref={ref} className="relative h-[440vh] bg-forest-950 text-white" aria-label="Five pillars to rebuild Kenya">
      <div className="grain sticky top-0 h-[100svh] overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute top-1/4 right-[-10%] size-[44rem] rounded-full bg-brand/20 blur-[160px]" />

        <div className="relative mx-auto grid h-full max-w-7xl grid-rows-[auto_minmax(0,1fr)_auto] gap-x-12 gap-y-5 px-4 pt-24 pb-6 [grid-template-areas:'head'_'stage'_'detail'] sm:px-6 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:gap-y-8 lg:pt-28 lg:pb-14 lg:[grid-template-areas:'head_stage'_'detail_stage'] lg:px-8">
          <header className="[grid-area:head]">
            <Eyebrow tone="light">The plan</Eyebrow>
            <h2 className="font-display mt-4 text-[2.4rem] leading-[1.02] font-semibold sm:mt-6 sm:text-6xl">
              <SplitText text="Five pillars." className="block" />
              <SplitText text="One Republic." delay={0.15} className="block" wordClassName="text-leaf" />
            </h2>
            {/* Progress: one segment per pillar */}
            <div className="mt-5 hidden gap-1.5 sm:flex lg:mt-8" role="group" aria-label="Pillars">
              {pillars.map((p, i) => (
                <button
                  key={p.id}
                  type="button"
                  disabled={step < i}
                  onClick={() => setPicked(i)}
                  aria-label={`Pillar ${p.number}: ${p.short}`}
                  className="group relative h-8 flex-1 disabled:cursor-default"
                >
                  <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/10">
                    <motion.span
                      className={`absolute inset-0 origin-left rounded-full ${shown === i ? 'bg-leaf' : 'bg-white/50'}`}
                      initial={false}
                      animate={{ scaleX: step >= i ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: easeOutExpo }}
                    />
                  </span>
                </button>
              ))}
            </div>
          </header>

          {/* The temple */}
          <div className="relative flex min-h-0 items-end justify-center [grid-area:stage]">
            <motion.div
              aria-hidden
              style={{ opacity: glow }}
              className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgba(123,215,150,0.35),transparent_65%)]"
            />
            <div className="relative flex h-full max-h-[36rem] w-[90%] max-w-[34rem] flex-col justify-end pt-2 sm:w-full">
              {/* Roof: pediment, cornice and architrave lower together */}
              <motion.div style={{ y: roofY, opacity: roofOpacity }} className="relative -mx-[4%] shrink-0">
                <div className="relative aspect-[6/1] [clip-path:polygon(50%_0,100%_100%,0_100%)] bg-paper">
                  <div className="absolute inset-x-[30%] bottom-[14%] flex justify-center">
                    <span className="font-display text-[clamp(0.7rem,2.4vw,1.35rem)] font-semibold tracking-[0.32em] text-forest-950" lang="sw">
                      {[...'HARAMBEE'].map((ch, i) => (
                        <motion.span
                          key={i}
                          className="inline-block"
                          initial={false}
                          animate={complete ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
                          transition={{ duration: 0.5, delay: complete ? 0.15 + i * 0.05 : 0, ease: easeOutExpo }}
                        >
                          {ch}
                        </motion.span>
                      ))}
                    </span>
                  </div>
                </div>
                <div className="mt-1 h-2 rounded-[2px] bg-paper sm:h-2.5" />
                <div className="mx-[3%] mt-1 flex h-6 items-center justify-center rounded-[2px] bg-paper/90 sm:h-8">
                  <span className="text-[0.55rem] font-semibold tracking-[0.4em] text-forest-950/60 uppercase sm:text-[0.65rem]" lang="sw">
                    Jamhuri ya Kenya
                  </span>
                </div>
              </motion.div>

              {/* Columns */}
              <div className="relative mx-[5%] flex min-h-0 flex-1 gap-[4%]">
                {pillars.map((p, i) => (
                  <Column
                    key={p.id}
                    pillar={p}
                    progress={scrollYProgress}
                    range={rise[i]}
                    raised={step >= i}
                    lit={shown === i}
                    marble={complete && shown !== i}
                    onPick={() => setPicked(i)}
                  />
                ))}
              </div>

              {/* Foundation: the Constitution */}
              <motion.div style={{ y: foundationY, opacity: foundationOpacity }} className="shrink-0">
                <div className="mx-[2%] h-2.5 rounded-[2px] bg-paper/90 sm:h-3" />
                <div className="mt-1 flex h-6 items-center justify-center rounded-[2px] bg-paper sm:h-8">
                  <span className="text-[0.55rem] font-semibold tracking-[0.3em] text-forest-950/70 uppercase sm:text-[0.65rem]">
                    <span lang="sw">Katiba ya Kenya</span> · 2010
                  </span>
                </div>
                <div className="-mx-[3%] mt-1 flex h-6 items-center justify-center rounded-[2px] bg-paper-dark sm:h-8">
                  <span className="text-[0.55rem] font-semibold tracking-[0.3em] text-forest-950/50 uppercase sm:text-[0.65rem]">
                    The Constitution of Kenya
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Detail */}
          <div className="min-h-[11.5rem] [grid-area:detail] sm:min-h-[14rem] lg:min-h-0">
            <AnimatePresence mode="wait" initial={false}>
              {shown !== null ? (
                <Detail key={pillars[shown].id} pillar={pillars[shown]} />
              ) : complete ? (
                <Panel key="complete">
                  <p className="text-xs font-semibold tracking-[0.16em] text-sun uppercase">The whole plan</p>
                  <h3 className="font-display mt-3 text-3xl leading-tight font-semibold sm:text-4xl" lang="sw">
                    Harambee.
                  </h3>
                  <p className="mt-3 max-w-md text-white/70 sm:text-lg">
                    Let’s all pull together. Five pillars holding up one Republic, built on the Constitution we gave
                    ourselves. Tap a pillar to explore it.
                  </p>
                  <div className="mt-6 hidden sm:block">
                    <Button to="/pillars" variant="ghost" icon={<ArrowRight className="size-4" />}>
                      Explore the full plan
                    </Button>
                  </div>
                </Panel>
              ) : (
                <Panel key="intro">
                  <p className="text-xs font-semibold tracking-[0.16em] text-sun uppercase">The foundation</p>
                  <h3 className="font-display mt-3 text-3xl leading-tight font-semibold sm:text-4xl">Built on the Constitution.</h3>
                  <p className="mt-3 max-w-md text-white/70 sm:text-lg">
                    Every part of the plan stands on the Constitution of Kenya, 2010. Keep scrolling to raise the
                    pillars.
                  </p>
                </Panel>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

function Panel({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
      transition={{ duration: 0.45, ease: easeOutExpo }}
    >
      {children}
    </motion.div>
  )
}

function Detail({ pillar }: { pillar: Pillar }) {
  const Icon = pillar.icon
  const extra = pillar.points.length - 4
  return (
    <Panel>
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-xl bg-leaf text-forest-950">
          <Icon className="size-5" />
        </span>
        <p className="text-xs font-semibold tracking-[0.16em] text-sun uppercase">
          Pillar {pillar.number} <span className="text-white/40">/ 05</span>
        </p>
      </div>
      <h3 className="font-display mt-4 text-2xl leading-[1.08] font-semibold sm:text-3xl lg:text-4xl">{pillar.title}</h3>
      <p className="mt-3 line-clamp-3 max-w-lg text-white/70 sm:line-clamp-none sm:text-lg">{pillar.summary}</p>
      <ul className="mt-5 hidden flex-wrap gap-2 sm:flex">
        {pillar.points.slice(0, 4).map((pt) => (
          <li key={pt} className="rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-sm text-white/80">
            {pt}
          </li>
        ))}
        {extra > 0 && <li className="rounded-full px-3 py-1.5 text-sm text-leaf">+{extra} more</li>}
      </ul>
    </Panel>
  )
}

type ColumnProps = {
  pillar: Pillar
  progress: MotionValue<number>
  range: [number, number]
  raised: boolean
  lit: boolean
  marble: boolean
  onPick: () => void
}

/** One pillar. It slides up out of its slot in the ground as the section scrolls. */
function Column({ pillar, progress, range, raised, lit, marble, onPick }: ColumnProps) {
  const y = useTransform(progress, range, ['104%', '0%'], { ease: easeOut })
  const Icon = pillar.icon

  // Fluting (vertical grooves) is layered over each state's body gradient.
  const tone = lit
    ? { slab: 'bg-leaf', text: 'text-forest-950', body: ['#7bd796', '#2f9e4f'], flute: 'rgba(7,20,14,0.12)' }
    : marble
      ? { slab: 'bg-paper', text: 'text-forest-950', body: ['#f5f0e6', '#ebe3d3'], flute: 'rgba(7,20,14,0.08)' }
      : { slab: 'bg-white/20', text: 'text-white/70', body: ['rgba(255,255,255,0.09)', 'rgba(255,255,255,0.05)'], flute: 'rgba(255,255,255,0.07)' }

  return (
    // Clip only the bottom edge (the ground line) so the glow can still spill out sideways and above.
    <div className="relative min-w-0 flex-1 [clip-path:inset(-48px_-48px_0_-48px)]">
      <motion.button
        type="button"
        style={{ y }}
        onClick={onPick}
        disabled={!raised}
        aria-pressed={lit}
        aria-label={`Pillar ${pillar.number}: ${pillar.title}`}
        data-cursor={raised ? 'Explore' : undefined}
        className={`group absolute inset-0 flex flex-col transition-[filter] duration-500 ${lit ? 'drop-shadow-[0_0_28px_rgba(123,215,150,0.45)]' : ''}`}
      >
        <span className={`h-2.5 w-full shrink-0 rounded-[2px] transition-colors duration-500 sm:h-3.5 ${tone.slab}`} />
        <span className={`mx-[8%] mt-0.5 h-1.5 shrink-0 rounded-[1px] transition-colors duration-500 ${tone.slab}`} />
        <span
          className={`relative mx-[14%] flex min-h-0 flex-1 flex-col items-center justify-between overflow-hidden py-3 transition-colors duration-500 group-hover:brightness-110 ${tone.text}`}
          style={{
            backgroundImage: `repeating-linear-gradient(90deg, transparent 0 18%, ${tone.flute} 18% 22%), linear-gradient(${tone.body[0]}, ${tone.body[1]})`,
          }}
        >
          <span className="font-display text-sm font-semibold sm:text-lg">{pillar.number}</span>
          <span className="hidden text-[0.7rem] font-semibold tracking-[0.18em] whitespace-nowrap uppercase [writing-mode:vertical-rl] rotate-180 sm:block sm:text-xs">
            {pillar.short}
          </span>
          <Icon className="size-4 sm:size-5" />
        </span>
        <span className={`mx-[8%] mb-0.5 h-1.5 shrink-0 rounded-[1px] transition-colors duration-500 ${tone.slab}`} />
        <span className={`h-2.5 w-full shrink-0 rounded-[2px] transition-colors duration-500 sm:h-3.5 ${tone.slab}`} />
      </motion.button>
    </div>
  )
}
