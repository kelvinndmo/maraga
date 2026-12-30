import { motion, useInView, useScroll, useSpring, type MotionValue } from 'motion/react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { createRef, useEffect, useState, type RefObject } from 'react'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { PageHeader } from '../components/PageHeader'
import { allCounties } from '../data/counties'
import { issues } from '../data/issues'
import { pillars, type Pillar } from '../data/site'
import { useHashScroll } from '../lib/hash'
import { easeOutExpo, inView } from '../lib/motion'
import { scrollToElement } from '../lib/scroll'
import { trackSpotlight } from '../lib/spotlight'

export function Pillars() {
  useHashScroll()
  const [active, setActive] = useState(pillars[0].id)
  const [blocks] = useState(() => pillars.map(() => createRef<HTMLElement>()))

  return (
    <>
      <PageHeader
        eyebrow="Our campaign pillars"
        title="The plan to rebuild"
        accent="a better Kenya."
        intro="The core principles and detailed plans that will guide our mission to build a better future."
      />

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <aside className="hidden lg:col-span-4 lg:block">
            <nav className="sticky top-28" aria-label="Pillars">
              <ReadingTemple blocks={blocks} active={active} />
              <p className="mt-8 mb-4 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Jump to</p>
              <ul className="space-y-1">
                {pillars.map((p) => (
                  <li key={p.id}>
                    <a
                      href={`#${p.id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        const el = document.getElementById(p.id)
                        if (el) scrollToElement(el)
                      }}
                      className={`relative flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors ${
                        active === p.id ? 'text-white' : 'text-ink/60 hover:text-ink'
                      }`}
                    >
                      {active === p.id && (
                        <motion.span
                          layoutId="pillar-spy"
                          className="absolute inset-0 rounded-2xl bg-forest-950"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                      <span className={`font-display relative text-lg ${active === p.id ? 'text-sun' : ''}`}>{p.number}</span>
                      <span className="relative font-medium">{p.short}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-6 lg:col-span-8">
            {pillars.map((p, i) => (
              <PillarBlock key={p.id} pillar={p} blockRef={blocks[i]} onActive={setActive} />
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}

/** A small temple whose columns fill as you read through each pillar. */
function ReadingTemple({ blocks, active }: { blocks: RefObject<HTMLElement | null>[]; active: string }) {
  return (
    <div aria-hidden className="rounded-[1.75rem] border border-ink/10 bg-white p-6">
      <p className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Your progress through the plan</p>
      <div className="mt-5">
        <div className="mx-[-3%] aspect-[7/1] bg-forest-950 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
        <div className="mx-[-3%] mt-0.5 h-1.5 rounded-[1px] bg-forest-950" />
        <div className="mt-1 flex h-36 gap-[5%] px-[4%]">
          {pillars.map((p, i) => (
            <Gauge key={p.id} target={blocks[i]} number={p.number} on={active === p.id} />
          ))}
        </div>
        <div className="mt-1 h-1.5 rounded-[1px] bg-forest-950" />
        <div className="mx-[-3%] mt-0.5 flex h-5 items-center justify-center rounded-[1px] bg-paper-dark">
          <span className="text-[0.55rem] font-semibold tracking-[0.3em] text-ink/50 uppercase">Constitution of Kenya</span>
        </div>
      </div>
    </div>
  )
}

function Gauge({ target, number, on }: { target: RefObject<HTMLElement | null>; number: string; on: boolean }) {
  const { scrollYProgress } = useScroll({ target, offset: ['start 0.7', 'end 0.45'] })
  const fill = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 })
  return (
    <div className="relative flex flex-1 flex-col">
      <span className="h-1.5 rounded-[1px] bg-forest-950/80" />
      <span className="relative mx-[12%] flex-1 overflow-hidden bg-paper">
        <Fill value={fill} on={on} />
        <span
          className={`font-display absolute inset-x-0 bottom-2 text-center text-xs font-semibold transition-colors duration-300 ${on ? 'text-forest-950' : 'text-ink/40'}`}
        >
          {number}
        </span>
      </span>
      <span className="h-1.5 rounded-[1px] bg-forest-950/80" />
    </div>
  )
}

function Fill({ value, on }: { value: MotionValue<number>; on: boolean }) {
  return (
    <motion.span
      style={{ scaleY: value }}
      className={`absolute inset-0 origin-bottom transition-colors duration-300 ${on ? 'bg-leaf' : 'bg-brand/35'}`}
    />
  )
}

type PillarBlockProps = { pillar: Pillar; blockRef: RefObject<HTMLElement | null>; onActive: (id: string) => void }

function PillarBlock({ pillar, blockRef: ref, onActive }: PillarBlockProps) {
  // "Active" = this block crosses the band ~40% down the viewport.
  const isActive = useInView(ref, { margin: '-40% 0px -55% 0px' })
  useEffect(() => {
    if (isActive) onActive(pillar.id)
  }, [isActive, onActive, pillar.id])

  const Icon = pillar.icon
  const tackles = issues.filter((i) => i.pillar === pillar.id)
  const countyCount = allCounties.filter((c) => c.plan.some((p) => p.pillar === pillar.id)).length
  return (
    <motion.article
      ref={ref}
      id={pillar.id}
      onMouseMove={trackSpotlight}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={inView}
      transition={{ duration: 1, ease: easeOutExpo }}
      className="spotlight group scroll-mt-28 overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-8 sm:p-12"
    >
      <span
        aria-hidden
        className="font-display pointer-events-none absolute -top-8 -right-2 text-[11rem] leading-none font-semibold text-ink/[0.04] transition-colors duration-700 group-hover:text-brand/10"
      >
        {pillar.number}
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-2xl bg-forest-950 text-leaf transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-rotate-6 group-hover:scale-110">
        <Icon className="size-6" />
      </span>
      <h2 className="font-display relative mt-8 max-w-xl text-3xl leading-tight font-semibold sm:text-4xl">{pillar.title}</h2>
      <p className="relative mt-4 max-w-2xl text-lg text-muted">{pillar.summary}</p>

      <motion.ol
        initial="hidden"
        whileInView="show"
        viewport={inView}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
        className="relative mt-10 grid gap-3 sm:grid-cols-2"
      >
        {pillar.points.map((pt, i) => (
          <motion.li
            key={pt}
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } },
            }}
            className="flex items-start gap-3 rounded-2xl bg-paper p-4"
          >
            <span className="font-display mt-0.5 text-sm text-sun">{toRoman(i + 1)}.</span>
            <span className="font-medium text-ink/85">{pt}</span>
          </motion.li>
        ))}
      </motion.ol>

      {/* Where this pillar shows up elsewhere: the issues it fixes and the county plans that use it */}
      <div className="relative mt-8 flex flex-wrap items-center gap-2 border-t border-ink/10 pt-6">
        <span className="mr-1 text-xs font-semibold tracking-[0.14em] text-muted uppercase">Fixes</span>
        {tackles.map((issue) => (
          <Link
            key={issue.id}
            to={`/issues#${issue.id}`}
            className="group/chip inline-flex items-center gap-1 rounded-full border border-ink/10 px-3 py-1.5 text-sm font-medium text-ink/75 transition-colors hover:border-brand hover:text-brand"
          >
            {issue.category}
            <ArrowUpRight className="size-3.5 opacity-50 transition-opacity group-hover/chip:opacity-100" />
          </Link>
        ))}
        <Link
          to="/counties"
          className="inline-flex items-center gap-1.5 rounded-full bg-forest-950 px-3 py-1.5 text-sm font-medium text-leaf transition-colors hover:bg-forest-800 sm:ml-auto"
        >
          <MapPin className="size-3.5" />
          In {countyCount} county plans
        </Link>
      </div>
    </motion.article>
  )
}

const toRoman = (n: number) => ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii'][n - 1] ?? String(n)
