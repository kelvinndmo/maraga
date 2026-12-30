import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState } from 'react'
import { countyLinks, countyPoints, mapSize, NAIROBI, pad3, places, shapes, shortName } from '../data/kenya'
import { easeInOutQuart, easeOutExpo } from '../lib/motion'

const nairobi = countyPoints[NAIROBI]
const maxDist = Math.max(...countyPoints.map((c) => Math.hypot(c.x - nairobi.x, c.y - nairobi.y)))
/** Dots ripple outward from the capital once the border has drawn itself. */
const rippleDelay = (i: number) =>
  1.1 + (Math.hypot(countyPoints[i].x - nairobi.x, countyPoints[i].y - nairobi.y) / maxDist) * 1.1

const FULL = `0 0 ${mapSize.width} ${mapSize.height}`
const ZOOM = 2.6
const focusBox = (i: number) => {
  const w = mapSize.width / ZOOM
  const h = mapSize.height / ZOOM
  const c = countyPoints[i]
  return `${(c.x - w / 2).toFixed(1)} ${(c.y - h / 2).toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`
}

type KenyaMapProps = {
  /** Index into `countyPoints` of the highlighted county. */
  active: number | null
  onHover?: (i: number | null) => void
  onSelect?: (i: number) => void
  /** Fade counties that don't match a filter. */
  isDimmed?: (i: number) => boolean
  /** Zoom in on one county and label its neighbours (county pages). */
  focus?: number
  /** Called once the entrance animation has finished. */
  onSettled?: () => void
  className?: string
}

/**
 * Illustrative map of Kenya: the border draws itself, then the 47 counties ripple out from Nairobi,
 * linked by a decorative mesh. Hover, select, filter or zoom in on a county.
 */
export function KenyaMap({ active, onHover, onSelect, isDimmed, focus, onSettled, className = '' }: KenyaMapProps) {
  const reduce = useReducedMotion()
  const uid = useId().replace(/:/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const drawn = useInView(ref, { once: true, amount: 0.3 })
  const [settled, setSettled] = useState(false)
  const zoomed = focus !== undefined

  // Keep the latest callback without restarting the timer when the parent re-renders.
  const settledCallback = useRef(onSettled)
  useEffect(() => {
    settledCallback.current = onSettled
  })
  useEffect(() => {
    if (!drawn) return
    const id = setTimeout(() => {
      setSettled(true)
      settledCallback.current?.()
    }, 2600)
    return () => clearTimeout(id)
  }, [drawn])

  const current = active === null ? null : countyPoints[active]
  // When zoomed, keep marks the same visual size by shrinking them in map units.
  const k = zoomed ? 1 / ZOOM : 1

  return (
    <div ref={ref} className={`relative aspect-[510/600] w-full ${className}`}>
      <motion.svg
        viewBox={FULL}
        initial={false}
        animate={{ viewBox: zoomed && drawn ? focusBox(focus) : FULL }}
        transition={{ duration: reduce ? 0 : 1.8, delay: 1.4, ease: easeInOutQuart }}
        className="absolute inset-0 size-full"
        role="img"
        aria-label={zoomed ? `Map locating ${shortName(countyPoints[focus].name)} County in Kenya` : 'Map of Kenya showing all 47 counties'}
      >
        <defs>
          <clipPath id={`${uid}-clip`}>
            <path d={shapes.border} />
          </clipPath>
          <radialGradient id={`${uid}-fill`} cx="58%" cy="52%" r="65%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f5f0e6" />
          </radialGradient>
        </defs>

        {!zoomed && (
          <g>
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
              <tspan x={places.ocean[0]} lang="sw">
                Bahari Hindi
              </tspan>
              <tspan x={places.ocean[0]} dy="12" className="fill-ink/30">
                Indian Ocean
              </tspan>
            </text>
          </g>
        )}

        {/* Country */}
        <motion.path
          d={shapes.border}
          fill={`url(#${uid}-fill)`}
          initial={{ fillOpacity: 0 }}
          animate={drawn ? { fillOpacity: 1 } : undefined}
          transition={{ duration: 1, delay: 0.8 }}
        />
        <g clipPath={`url(#${uid}-clip)`}>
          {[16, 32, 50, 70, 94].map((r, i) => (
            <ellipse
              key={r}
              cx={places.mountKenya[0]}
              cy={places.mountKenya[1]}
              rx={r * 1.15}
              ry={r}
              className="fill-none stroke-brand"
              strokeOpacity={0.16 - i * 0.025}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <path
            d="M182 30 C180 110 172 210 168 280 C164 330 196 340 190 370 C184 400 172 440 166 480"
            className="fill-none stroke-sun/10"
            strokeWidth="26"
            strokeLinecap="round"
          />
        </g>
        <path d={shapes.lakeTurkana} className="fill-[#cfe2da] stroke-brand/30" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <path d={shapes.lakeVictoria} className="fill-[#cfe2da] stroke-brand/30" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <motion.path
          d={shapes.border}
          fill="none"
          className="stroke-ink/70"
          strokeWidth={1.3 * k}
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={drawn ? { pathLength: 1 } : undefined}
          transition={{ duration: reduce ? 0 : 1.8, ease: easeInOutQuart }}
        />

        {!zoomed && (
          <motion.g initial={{ opacity: 0 }} animate={drawn ? { opacity: 1 } : undefined} transition={{ delay: 1.2, duration: 0.8 }}>
            <line x1="40" x2="470" y1={places.equatorY} y2={places.equatorY} className="stroke-sun/50" strokeDasharray="3 5" />
            <text x="472" y={places.equatorY + 3} className="fill-sun text-[8px] font-semibold tracking-[0.2em] uppercase">
              0°
            </text>
            <text x="466" y={places.equatorY - 5} textAnchor="end" className="fill-sun/70 text-[7px] font-semibold tracking-[0.25em] uppercase">
              Equator
            </text>
            <g className="text-[7px] font-semibold tracking-[0.2em] uppercase">
              <text x={places.lakeTurkanaLabel[0]} y={places.lakeTurkanaLabel[1]} className="fill-brand/60">
                <tspan x={places.lakeTurkanaLabel[0]}>Lake</tspan>
                <tspan x={places.lakeTurkanaLabel[0]} dy="9">
                  Turkana
                </tspan>
              </text>
              <text x={6} y={places.lakeVictoriaLabel[1]} className="fill-brand/60">
                <tspan x={6}>Lake</tspan>
                <tspan x={6} dy="9">
                  Victoria
                </tspan>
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
            <g transform={`translate(${places.mountKenya[0]} ${places.mountKenya[1]})`}>
              <path d="M-9 4 L-2 -9 L0 -6 L2 -10 L9 4 Z" className="fill-forest-800" />
              <path d="M-3.6 -6.5 L-2 -9 L0 -6 L2 -10 L4 -5.6 L1.8 -6.6 L0 -4.4 L-1.8 -6 Z" className="fill-white" />
              <path d="M2 -12 L11 -44" className="stroke-forest-800/40" strokeWidth="0.7" />
              <text x="12" y="-56" className="fill-forest-800 text-[6.5px] font-semibold tracking-[0.12em] uppercase">
                <tspan x="12">Mt Kenya</tspan>
                <tspan x="12" dy="8" className="fill-forest-800/60">
                  5,199 m
                </tspan>
              </text>
            </g>
          </motion.g>
        )}

        {/* Mesh linking neighbouring counties */}
        <g strokeLinecap="round">
          {countyLinks.map(([a, b]) => {
            const p = countyPoints[a]
            const q = countyPoints[b]
            const lit = a === active || b === active
            const faded = isDimmed && (isDimmed(a) || isDimmed(b))
            return (
              <motion.line
                key={`${a}-${b}`}
                x1={p.x}
                y1={p.y}
                x2={q.x}
                y2={q.y}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={drawn ? { pathLength: 1, opacity: faded ? 0.15 : 1 } : undefined}
                transition={{ duration: 0.8, delay: settled ? 0 : Math.min(rippleDelay(a), rippleDelay(b)) + 0.2 }}
                className={`transition-[stroke] duration-300 ${lit ? 'stroke-sun' : 'stroke-brand/25'}`}
                strokeWidth={(lit ? 1.4 : 0.8) * k}
              />
            )
          })}
        </g>

        {/* County dots */}
        {countyPoints.map((c, i) => {
          const isActive = i === active
          const capital = i === NAIROBI
          const dim = isDimmed?.(i) ?? false
          return (
            <g
              key={c.name}
              transform={`translate(${c.x} ${c.y})`}
              onPointerEnter={onHover ? () => onHover(i) : undefined}
              onPointerLeave={onHover ? () => onHover(null) : undefined}
              onClick={onSelect ? () => onSelect(i) : undefined}
              className={onSelect ? 'cursor-pointer' : undefined}
              data-cursor={onSelect ? shortName(c.name) : undefined}
              opacity={dim ? 0.22 : 1}
              style={{ transition: 'opacity 0.4s' }}
            >
              <circle r={9 * k} fill="transparent" />
              {isActive && !reduce && (
                <motion.circle
                  r={6 * k}
                  className="fill-none stroke-sun"
                  strokeWidth={k}
                  initial={{ scale: 1, opacity: 0.8 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
              <motion.circle
                r={(capital ? 5.5 : 4.2) * k}
                initial={{ scale: 0 }}
                animate={drawn ? { scale: isActive ? 1.5 : 1 } : undefined}
                transition={{ type: 'spring', stiffness: 420, damping: 18, delay: settled ? 0 : rippleDelay(i) }}
                className={`transition-[fill] duration-300 ${isActive ? 'fill-sun' : capital ? 'fill-forest-950' : 'fill-brand'}`}
                stroke="#fff"
                strokeWidth={1.4 * k}
              />
              {/* Names appear around the focused county once zoomed in */}
              {zoomed && (
                <motion.text
                  x={7 * k}
                  y={3 * k}
                  initial={{ opacity: 0 }}
                  animate={drawn ? { opacity: 1 } : undefined}
                  transition={{ delay: 3, duration: 0.6 }}
                  className={isActive ? 'fill-sun font-bold' : 'fill-ink/55 font-semibold'}
                  style={{ fontSize: (isActive ? 13 : 9) * k }}
                >
                  {shortName(c.name)}
                </motion.text>
              )}
            </g>
          )
        })}

        {!zoomed && (
          <motion.text
            x={nairobi.x + 10}
            y={nairobi.y + 16}
            initial={{ opacity: 0 }}
            animate={drawn ? { opacity: 1 } : undefined}
            transition={{ delay: 1.4 }}
            className="fill-forest-950 text-[8px] font-bold tracking-[0.18em] uppercase"
          >
            Nairobi
          </motion.text>
        )}
      </motion.svg>

      {/* Tooltip pinned to the highlighted county */}
      <AnimatePresence>
        {drawn && current && !zoomed && (
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.35, ease: easeOutExpo }}
            style={{ left: `${(current.x / mapSize.width) * 100}%`, top: `${(current.y / mapSize.height) * 100}%` }}
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+16px)] rounded-full bg-forest-950 px-2.5 py-1 text-[0.7rem] font-semibold whitespace-nowrap text-white shadow-lg sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <span className="mr-1.5 text-leaf tabular-nums">{pad3(current.code)}</span>
            {shortName(current.name)}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
