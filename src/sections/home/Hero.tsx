import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react'
import { ArrowRight, Heart } from 'lucide-react'
import { useRef, type MouseEvent } from 'react'
import { Button } from '../../components/Button'
import { Eyebrow } from '../../components/Eyebrow'
import { images, links } from '../../data/site'
import { useIntroDone } from '../../lib/intro'
import { HeroHorizon } from './HeroHorizon'
import { easeInOutQuart, easeOutExpo, fvHover, fvRest, fvThin } from '../../lib/motion'

const lines = [
  { text: 'Reset.', className: '' },
  { text: 'Restore.', className: '' },
  { text: 'Rebuild.', className: 'text-leaf' },
]

const fadeUp = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, delay, ease: easeOutExpo } },
})

const heroChar: Variants = {
  hidden: { y: '115%', fontVariationSettings: fvThin },
  show: { y: '0%', fontVariationSettings: fvRest, transition: { duration: 1.2, ease: easeOutExpo } },
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const introDone = useIntroDone()

  // Scroll: copy drifts up and fades, portrait layers sink at different rates.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -140])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%'])
  const frameScrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 80])
  const sunScrollY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180])

  // Pointer: each layer shifts by a different amount for depth.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const smx = useSpring(mx, { stiffness: 50, damping: 18 })
  const smy = useSpring(my, { stiffness: 50, damping: 18 })
  const glowX = useMotionValue(-1000)
  const glowY = useMotionValue(-1000)
  const glow = useMotionTemplate`radial-gradient(38rem circle at ${glowX}px ${glowY}px, rgba(123,215,150,0.11), transparent 60%)`

  const sunX = useTransform(smx, (v) => v * -44)
  const sunY = useTransform([sunScrollY, smy], ([s, m]: number[]) => s + m * -32)
  const frameX = useTransform(smx, (v) => v * 16)
  const frameY = useTransform([frameScrollY, smy], ([f, m]: number[]) => f + m * 12)
  const sealX = useTransform(smx, (v) => v * 36)
  const sealY = useTransform(smy, (v) => v * 30)
  const cardX = useTransform(smx, (v) => v * 26)
  const cardY = useTransform(smy, (v) => v * 22)

  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
    glowX.set(e.clientX - r.left)
    glowY.set(e.clientY - r.top)
  }

  return (
    <motion.section
      ref={ref}
      onMouseMove={onMouseMove}
      initial="hidden"
      animate={introDone ? 'show' : 'hidden'}
      className="grain relative isolate flex min-h-[100svh] items-center overflow-hidden bg-forest-950 pt-32 pb-24 text-white lg:pt-28"
    >
      {/* Ambient light, grid and a glow that trails the pointer */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-20%] left-[-10%] size-[50rem] rounded-full bg-brand/25 blur-[160px]" />
        <div className="absolute right-[-15%] bottom-[-30%] size-[44rem] rounded-full bg-forest-700/60 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <motion.div className="absolute inset-0" style={{ background: glow }} />
        <HeroHorizon pointer={smx} progress={scrollYProgress} />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <motion.div style={{ y: textY, opacity: textOpacity }} className="lg:col-span-7">
          <motion.div variants={fadeUp(0.05)}>
            <Eyebrow tone="light">Presidential Campaign 2027</Eyebrow>
          </motion.div>

          <motion.h1
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
            className="font-display mt-8 text-[clamp(3.75rem,11vw,9rem)] leading-[0.92] font-semibold"
          >
            <span className="sr-only">Reset. Restore. Rebuild.</span>
            {lines.map((line) => (
              <span key={line.text} aria-hidden className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block whitespace-nowrap ${line.className}`}
                  variants={{ show: { transition: { staggerChildren: 0.035 } } }}
                >
                  {[...line.text].map((ch, j) => (
                    <motion.span
                      key={j}
                      className="inline-block"
                      variants={heroChar}
                      whileHover={{ fontVariationSettings: fvHover, transition: { duration: 0.25, ease: 'easeOut' } }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Hand-drawn underline beneath "Rebuild." — sized in em so it tracks the headline */}
          <svg
            aria-hidden
            viewBox="0 0 420 24"
            className="-mt-2 ml-1 h-[0.14em] w-[3.1em] text-[length:clamp(3.75rem,11vw,9rem)] text-sun"
          >
            <motion.path
              d="M4 16C80 6 180 4 260 9s120 8 156 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinecap="round"
              variants={{
                hidden: { pathLength: 0 },
                show: { pathLength: 1, transition: { duration: 1.1, delay: 1, ease: easeInOutQuart } },
              }}
            />
          </svg>

          <motion.p
            variants={fadeUp(0.7)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-white/70 sm:text-xl"
          >
            Join David Maraga’s vision for a better Kenya. Together, we can restore integrity, rebuild our
            institutions, and reset our nation’s course toward prosperity and justice.
          </motion.p>

          <motion.div variants={fadeUp(0.85)} className="mt-10 flex flex-wrap gap-3">
            <Button to="/join" variant="primary" icon={<ArrowRight className="size-4" />}>
              Join the Movement
            </Button>
            <Button href={links.donate} variant="ghost" icon={<Heart className="size-4" />}>
              Contribute now
            </Button>
          </motion.div>
        </motion.div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          <motion.div
            aria-hidden
            style={{ x: sunX, y: sunY }}
            variants={{
              hidden: { opacity: 0, scale: 0.6 },
              show: { opacity: 1, scale: 1, transition: { duration: 1.6, delay: 0.2, ease: easeOutExpo } },
            }}
            className="absolute -top-10 left-1/2 aspect-square w-[85%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#ff7a59,#e5412f_50%,#b72d1f)] shadow-[0_0_140px_30px_rgba(229,65,47,0.35)]"
          />

          <motion.div
            style={{ x: frameX, y: frameY }}
            variants={{
              hidden: { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 32px 32px)' },
              show: {
                clipPath: 'inset(0% 0% 0% 0% round 999px 999px 32px 32px)',
                transition: { duration: 1.5, delay: 0.35, ease: easeInOutQuart },
              },
            }}
            className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem] bg-forest-800"
          >
            <motion.img
              src={images.portrait}
              alt="David Maraga, Presidential Candidate 2027"
              style={{ y: imgY }}
              variants={{
                hidden: { scale: 1.35 },
                show: { scale: 1.12, transition: { duration: 2.2, delay: 0.35, ease: easeOutExpo } },
              }}
              className="absolute inset-0 h-full w-full object-cover object-[60%_30%]"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-transparent to-transparent" />
          </motion.div>

          {/* Rotating seal */}
          <motion.div
            style={{ x: sealX, y: sealY }}
            variants={{
              hidden: { opacity: 0, scale: 0.5, rotate: -90 },
              show: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 1.2, delay: 1.1, ease: easeOutExpo } },
            }}
            className="absolute top-[6%] -left-2 size-28 sm:-left-8 sm:size-32"
          >
            <svg viewBox="0 0 120 120" className="size-full animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="seal" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <circle cx="60" cy="60" r="58" fill="#f5f0e6" />
              <text className="fill-forest-950 text-[10.5px] font-semibold uppercase">
                <textPath href="#seal" textLength="286" lengthAdjust="spacing">
                  Reset · Restore · Rebuild · 2027 ·
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-sun text-sm font-bold text-white">
              ’27
            </div>
          </motion.div>

          {/* Name card */}
          <motion.div
            style={{ x: cardX, y: cardY }}
            variants={{
              hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
              show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, delay: 1.3, ease: easeOutExpo } },
            }}
            className="absolute -right-2 -bottom-6 sm:-right-8"
          >
            <div className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 shadow-2xl backdrop-blur-xl">
              <p className="font-display text-xl font-semibold">David Maraga</p>
              <p className="mt-1 text-sm text-white/70">Former Chief Justice of Kenya</p>
              <p className="text-sm text-leaf">Presidential Candidate 2027</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        variants={fadeUp(1.8)}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.7rem] font-semibold tracking-[0.3em] text-white/40 uppercase lg:flex [@media(max-height:820px)]:!hidden"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-white/15">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-leaf"
            animate={{ y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: easeInOutQuart }}
          />
        </span>
      </motion.div>
    </motion.section>
  )
}
