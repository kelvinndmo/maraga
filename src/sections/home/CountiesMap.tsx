import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/Button'
import { Counter } from '../../components/Counter'
import { Eyebrow } from '../../components/Eyebrow'
import { FlagRule } from '../../components/FlagRule'
import { KenyaMap } from '../../components/KenyaMap'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { allCounties, countyPath } from '../../data/counties'
import { NAIROBI, pad3 } from '../../data/kenya'
import { easeOutExpo, fvRest, fvThin } from '../../lib/motion'
import { scrollToElement } from '../../lib/scroll'

const alphabetical = [...allCounties].sort((a, b) => a.display.localeCompare(b.display))

const facts = [
  { value: 47, label: 'Counties' },
  { value: 290, label: 'Constituencies' },
  { value: 1450, label: 'Wards' },
]

export function CountiesMap() {
  const reduce = useReducedMotion()
  const navigate = useNavigate()
  const [, setSearchParams] = useSearchParams()
  const sectionRef = useRef<HTMLElement>(null)
  const visible = useInView(sectionRef, { amount: 0.2 })

  const [settled, setSettled] = useState(false)
  const [auto, setAuto] = useState(NAIROBI)
  const [hovered, setHovered] = useState<number | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const county = allCounties[hovered ?? picked ?? auto]

  // Tour the counties until someone picks one.
  useEffect(() => {
    if (!settled || !visible || reduce || picked !== null || hovered !== null) return
    const id = setInterval(() => setAuto((a) => (a + 1) % allCounties.length), 2200)
    return () => clearInterval(id)
  }, [settled, visible, reduce, picked, hovered])

  const volunteer = () => {
    const form = document.getElementById('volunteer')
    if (form) {
      setSearchParams({ county: county.name }, { replace: true, preventScrollReset: true })
      scrollToElement(form, -40)
    } else {
      navigate(`/join?county=${encodeURIComponent(county.name)}`)
    }
  }

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-paper-dark pb-24 sm:pb-32" aria-labelledby="counties-heading">
      <FlagRule />
      <div className="relative mx-auto mt-20 grid max-w-7xl items-center gap-12 px-4 sm:mt-28 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <div className="lg:col-span-5">
          <Reveal>
            <Eyebrow>
              <span lang="sw">Kutoka pwani hadi ziwani</span>
            </Eyebrow>
          </Reveal>
          <h2 id="counties-heading" className="font-display mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl">
            <SplitText text="47 counties." className="block" />
            <SplitText text="One Kenya." delay={0.15} className="block" wordClassName="text-brand" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
              From the coast to the lake, from Mandera to Migori: every county has its own plan to be uplifted. Pick
              yours to see it.
            </p>
          </Reveal>

          {/* Live readout of the highlighted county */}
          <Reveal delay={0.15}>
            <div className="mt-10 rounded-[1.75rem] border border-ink/10 bg-paper p-6 shadow-[0_30px_60px_-40px_rgba(7,20,14,0.45)] sm:p-7">
              <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                <span>
                  <span lang="sw">Kaunti</span> · {county.region}
                </span>
                <span className="font-display text-sm tracking-normal text-sun tabular-nums">{pad3(county.code)} / 047</span>
              </div>
              <div className="relative mt-3 h-[3.4rem] overflow-hidden sm:h-[4rem]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.p
                    key={county.name}
                    initial={{ y: '100%', fontVariationSettings: fvThin, opacity: 0 }}
                    animate={{ y: '0%', fontVariationSettings: fvRest, opacity: 1 }}
                    exit={{ y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.6, ease: easeOutExpo }}
                    className="font-display absolute inset-x-0 truncate text-[2.6rem] leading-[1.25] font-semibold sm:text-5xl"
                  >
                    {county.display}
                  </motion.p>
                </AnimatePresence>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={county.slug}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="mt-1 line-clamp-1 text-sm text-muted"
                >
                  {county.tagline}
                </motion.p>
              </AnimatePresence>

              <label className="relative mt-5 block">
                <span className="sr-only">Find your county</span>
                <MapPin className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-brand" />
                <select
                  value={picked ?? ''}
                  onChange={(e) => setPicked(e.target.value === '' ? null : Number(e.target.value))}
                  className="h-12 w-full appearance-none rounded-full border border-ink/15 bg-white pr-10 pl-10 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] focus:border-brand focus:ring-4 focus:ring-brand/15"
                >
                  <option value="">Find your county</option>
                  {alphabetical.map((c) => (
                    <option key={c.slug} value={c.index}>
                      {c.display}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink/40" />
              </label>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                <Button
                  to={countyPath(county)}
                  variant="primary"
                  icon={<ArrowRight className="size-4" />}
                  wrapperClassName="flex-1"
                  className="w-full"
                >
                  See the plan
                </Button>
                <Button onClick={volunteer} variant="ghost-dark">
                  Volunteer here
                </Button>
              </div>
            </div>
          </Reveal>

          <dl className="mt-8 grid grid-cols-3 gap-4">
            {facts.map((f) => (
              <div key={f.label} className="border-l border-ink/15 pl-4">
                <dt className="text-[0.6rem] font-semibold tracking-[0.06em] text-muted uppercase sm:text-xs sm:tracking-[0.12em]">
                  {f.label}
                </dt>
                <dd className="font-display mt-1 text-3xl font-semibold tabular-nums sm:text-4xl">
                  <Counter to={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7">
          <KenyaMap
            active={county.index}
            onHover={setHovered}
            onSelect={setPicked}
            onSettled={() => setSettled(true)}
            className="mx-auto max-w-[38rem]"
          />
          <Link
            to="/counties"
            className="group mx-auto mt-4 flex w-fit items-center gap-2 text-sm font-semibold text-brand underline-offset-4 hover:underline"
          >
            Explore all 47 county plans
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
