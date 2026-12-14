import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { ArrowRight, ChevronDown, MapPin } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/Button'
import { Counter } from '../../components/Counter'
import { Eyebrow } from '../../components/Eyebrow'
import { FlagRule } from '../../components/FlagRule'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { countyLinks, countyPoints, mapSize, NAIROBI, places, shapes } from '../../data/kenya'
import { easeInOutQuart, easeOutExpo, fvRest, fvThin } from '../../lib/motion'
import { scrollToElement } from '../../lib/scroll'

const nairobi = countyPoints[NAIROBI]
const maxDist = Math.max(...countyPoints.map((c) => Math.hypot(c.x - nairobi.x, c.y - nairobi.y)))
/** Dots ripple outward from the capital once the border has drawn itself. */
const rippleDelay = (i: number) =>
  1.1 + (Math.hypot(countyPoints[i].x - nairobi.x, countyPoints[i].y - nairobi.y) / maxDist) * 1.1

const alphabetical = countyPoints.map((c, i) => ({ name: c.name, i })).sort((a, b) => a.name.localeCompare(b.name))
const pad = (n: number) => String(n).padStart(3, '0')
const shortName = (name: string) => name.replace(' City', '').replace('/', '–')

const facts = [
  { value: 47, label: 'Counties' },
  { value: 290, label: 'Constituencies' },
  { value: 1450, label: 'Wards' },
]

export function CountiesMap() {
  const reduce = useReducedMotion()
  const navigate = useNavigate()
  const [, setSearchParams] = useSearchParams()
  const mapRef = useRef<HTMLDivElement>(null)
  const drawn = useInView(mapRef, { once: true, amount: 0.3 })
  const visible = useInView(mapRef, { amount: 0.2 })

  const [settled, setSettled] = useState(false)
  const [auto, setAuto] = useState(NAIROBI)
  const [hovered, setHovered] = useState<number | null>(null)
  const [picked, setPicked] = useState<number | null>(null)
  const current = hovered ?? picked ?? auto
  const county = countyPoints[current]

  // Once the entrance ripple has finished, highlight changes should respond instantly.
  useEffect(() => {
    if (!drawn) return
    const id = setTimeout(() => setSettled(true), 2600)
    return () => clearTimeout(id)
  }, [drawn])

  // Tour the counties until someone picks one.
  useEffect(() => {
    if (!settled || !visible || reduce || picked !== null || hovered !== null) return
    const id = setInterval(() => setAuto((a) => (a + 1) % countyPoints.length), 1900)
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
    <section className="relative overflow-hidden bg-paper-dark pb-24 sm:pb-32" aria-labelledby="counties-heading">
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
              From the coast to the lake, from Mandera to Migori: the movement is organising in every county,
              constituency and ward. Find yours.
            </p>
          </Reveal>

          {/* Live readout of the highlighted county */}
          <Reveal delay={0.15}>
            <div className="mt-10 rounded-[1.75rem] border border-ink/10 bg-paper p-6 shadow-[0_30px_60px_-40px_rgba(7,20,14,0.45)] sm:p-7">
              <div className="flex items-center justify-between text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                <span>
                  <span lang="sw">Kaunti</span> · County
                </span>
                <span className="font-display text-sm tracking-normal text-sun tabular-nums">{pad(county.code)} / 047</span>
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
                    {shortName(county.name)}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">Find your county</span>
                  <MapPin className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-brand" />
                  <select
                    value={picked ?? ''}
                    onChange={(e) => setPicked(e.target.value === '' ? null : Number(e.target.value))}
                    className="h-12 w-full appearance-none rounded-full border border-ink/15 bg-white pr-10 pl-10 text-sm font-medium text-ink outline-none transition-[border-color,box-shadow] focus:border-brand focus:ring-4 focus:ring-brand/15"
                  >
                    <option value="">Find your county</option>
                    {alphabetical.map((c) => (
                      <option key={c.name} value={c.i}>
                        {shortName(c.name)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink/40" />
                </label>
                <Button onClick={volunteer} variant="primary" icon={<ArrowRight className="size-4" />}>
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

        {/* Map */}
        <div className="lg:col-span-7">
          <div ref={mapRef} className="relative mx-auto aspect-[510/600] w-full max-w-[38rem]">
            <svg
              viewBox={`0 0 ${mapSize.width} ${mapSize.height}`}
              className="absolute inset-0 size-full overflow-visible"
              role="img"
              aria-label="Map of Kenya showing all 47 counties"
            >
              <defs>
                <clipPath id="kenya-clip">
                  <path d={shapes.border} />
                </clipPath>
                <radialGradient id="kenya-fill" cx="58%" cy="52%" r="65%">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="100%" stopColor="#f5f0e6" />
                </radialGradient>
              </defs>

              {/* Neighbours */}
              {places.neighbours.map((n) => (
                <text
                  key={n.name}
                  x={n.at[0]}
                  y={n.at[1]}
                  transform={`rotate(${n.rotate} ${n.at[0]} ${n.at[1]})`}
                  textAnchor="middle"
                  className="fill-ink/30 text-[9px] font-semibold tracking-[0.3em] uppercase"
                >
                  {n.name}
                </text>
              ))}

              {/* Indian Ocean */}
              <g className="fill-none stroke-brand/30" strokeWidth="1.2" strokeLinecap="round">
                {[0, 1, 2].map((r) => (
                  <motion.path
                    key={r}
                    d={`M${places.ocean[0] - 22 + r * 10} ${places.ocean[1] - 38 + r * 12}q6 -5 12 0t12 0t12 0`}
                    animate={reduce ? undefined : { x: [0, 6, 0] }}
                    transition={{ duration: 4 + r, repeat: Infinity, ease: 'easeInOut' }}
                  />
                ))}
              </g>
              <text x={places.ocean[0]} y={places.ocean[1]} textAnchor="middle" className="fill-brand/60 text-[9px] font-semibold tracking-[0.25em] uppercase">
                <tspan x={places.ocean[0]} lang="sw">Bahari Hindi</tspan>
                <tspan x={places.ocean[0]} dy="12" className="fill-ink/30">Indian Ocean</tspan>
              </text>

              {/* Country */}
              <motion.path
                d={shapes.border}
                fill="url(#kenya-fill)"
                initial={{ fillOpacity: 0 }}
                animate={drawn ? { fillOpacity: 1 } : undefined}
                transition={{ duration: 1, delay: 0.8 }}
              />
              <g clipPath="url(#kenya-clip)">
                {/* Contours around Mount Kenya, and the floor of the Rift Valley */}
                {[16, 32, 50, 70, 94].map((r, i) => (
                  <ellipse
                    key={r}
                    cx={places.mountKenya[0]}
                    cy={places.mountKenya[1]}
                    rx={r * 1.15}
                    ry={r}
                    className="fill-none stroke-brand"
                    strokeOpacity={0.16 - i * 0.025}
                  />
                ))}
                <path
                  d="M182 30 C180 110 172 210 168 280 C164 330 196 340 190 370 C184 400 172 440 166 480"
                  className="fill-none stroke-sun/10"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
              </g>
              <path d={shapes.lakeTurkana} className="fill-[#cfe2da] stroke-brand/30" strokeWidth="0.8" />
              <path d={shapes.lakeVictoria} className="fill-[#cfe2da] stroke-brand/30" strokeWidth="0.8" />
              <motion.path
                d={shapes.border}
                fill="none"
                className="stroke-ink/70"
                strokeWidth="1.3"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={drawn ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.8, ease: easeInOutQuart }}
              />

              {/* Equator */}
              <motion.g initial={{ opacity: 0 }} animate={drawn ? { opacity: 1 } : undefined} transition={{ delay: 1.2, duration: 0.8 }}>
                <line x1="40" x2="470" y1={places.equatorY} y2={places.equatorY} className="stroke-sun/50" strokeDasharray="3 5" />
                <text x="472" y={places.equatorY + 3} className="fill-sun text-[8px] font-semibold tracking-[0.2em] uppercase">
                  0°
                </text>
                <text x="466" y={places.equatorY - 5} textAnchor="end" className="fill-sun/70 text-[7px] font-semibold tracking-[0.25em] uppercase">
                  Equator
                </text>
              </motion.g>

              {/* Labels */}
              <g className="text-[7px] font-semibold tracking-[0.2em] uppercase">
                <text x={places.lakeTurkanaLabel[0]} y={places.lakeTurkanaLabel[1]} className="fill-brand/60">
                  <tspan x={places.lakeTurkanaLabel[0]}>Lake</tspan>
                  <tspan x={places.lakeTurkanaLabel[0]} dy="9">Turkana</tspan>
                </text>
                <text x={6} y={places.lakeVictoriaLabel[1]} className="fill-brand/60">
                  <tspan x={6}>Lake</tspan>
                  <tspan x={6} dy="9">Victoria</tspan>
                </text>
                <text
                  x={places.rift[0]}
                  y={places.rift[1]}
                  transform={`rotate(-84 ${places.rift[0]} ${places.rift[1]})`}
                  textAnchor="middle"
                  className="fill-sun/40"
                >
                  Great Rift Valley
                </text>
              </g>

              {/* Mount Kenya */}
              <g transform={`translate(${places.mountKenya[0]} ${places.mountKenya[1]})`}>
                <path d="M-9 4 L-2 -9 L0 -6 L2 -10 L9 4 Z" className="fill-forest-800" />
                <path d="M-3.6 -6.5 L-2 -9 L0 -6 L2 -10 L4 -5.6 L1.8 -6.6 L0 -4.4 L-1.8 -6 Z" className="fill-white" />
                <path d="M2 -12 L11 -44" className="stroke-forest-800/40" strokeWidth="0.7" />
                <text x="12" y="-56" className="fill-forest-800 text-[6.5px] font-semibold tracking-[0.12em] uppercase">
                  <tspan x="12">Mt Kenya</tspan>
                  <tspan x="12" dy="8" className="fill-forest-800/60">5,199 m</tspan>
                </text>
              </g>

              {/* Mesh linking neighbouring counties */}
              <g strokeLinecap="round">
                {countyLinks.map(([a, b]) => {
                  const p = countyPoints[a]
                  const q = countyPoints[b]
                  const lit = a === current || b === current
                  return (
                    <motion.line
                      key={`${a}-${b}`}
                      x1={p.x}
                      y1={p.y}
                      x2={q.x}
                      y2={q.y}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={drawn ? { pathLength: 1, opacity: 1 } : undefined}
                      transition={{ duration: 0.8, delay: settled ? 0 : Math.min(rippleDelay(a), rippleDelay(b)) + 0.2 }}
                      className={`transition-[stroke] duration-300 ${lit ? 'stroke-sun' : 'stroke-brand/25'}`}
                      strokeWidth={lit ? 1.4 : 0.8}
                    />
                  )
                })}
              </g>

              {/* County dots */}
              {countyPoints.map((c, i) => {
                const active = i === current
                const capital = i === NAIROBI
                return (
                  <g
                    key={c.name}
                    transform={`translate(${c.x} ${c.y})`}
                    onPointerEnter={() => setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    onClick={() => setPicked(i)}
                    className="cursor-pointer"
                    data-cursor={shortName(c.name)}
                  >
                    <circle r="9" fill="transparent" />
                    {active && !reduce && (
                      <motion.circle
                        r="6"
                        className="fill-none stroke-sun"
                        initial={{ scale: 1, opacity: 0.8 }}
                        animate={{ scale: 3, opacity: 0 }}
                        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                      />
                    )}
                    <motion.circle
                      r={capital ? 5.5 : 4.2}
                      initial={{ scale: 0 }}
                      animate={drawn ? { scale: active ? 1.5 : 1 } : undefined}
                      transition={{ type: 'spring', stiffness: 420, damping: 18, delay: settled ? 0 : rippleDelay(i) }}
                      className={`transition-[fill] duration-300 ${active ? 'fill-sun' : capital ? 'fill-forest-950' : 'fill-brand'}`}
                      stroke="#fff"
                      strokeWidth="1.4"
                    />
                  </g>
                )
              })}

              {/* Capital label */}
              <motion.g initial={{ opacity: 0 }} animate={drawn ? { opacity: 1 } : undefined} transition={{ delay: 1.4 }}>
                <text x={nairobi.x + 10} y={nairobi.y + 16} className="fill-forest-950 text-[8px] font-bold tracking-[0.18em] uppercase">
                  Nairobi
                </text>
              </motion.g>
            </svg>

            {/* Tooltip pinned to the highlighted county */}
            <AnimatePresence>
              {drawn && (
                <motion.div
                  key={county.name}
                  initial={{ opacity: 0, y: 6, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, ease: easeOutExpo }}
                  style={{ left: `${(county.x / mapSize.width) * 100}%`, top: `${(county.y / mapSize.height) * 100}%` }}
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+16px)] whitespace-nowrap rounded-full bg-forest-950 px-2.5 py-1 text-[0.7rem] font-semibold text-white shadow-lg sm:px-3 sm:py-1.5 sm:text-xs"
                >
                  <span className="mr-1.5 text-leaf tabular-nums">{pad(county.code)}</span>
                  {shortName(county.name)}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
