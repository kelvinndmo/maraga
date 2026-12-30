import { countyPoints, mapSize, NAIROBI, pad3, places, shapes, shortName } from '../data/kenya'

const nairobi = countyPoints[NAIROBI]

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
  className?: string
}

/** Illustrative map of Kenya with one dot per county. Hover, select, filter or zoom in on a county. */
export function KenyaMap({ active, onHover, onSelect, isDimmed, focus, className = '' }: KenyaMapProps) {
  const zoomed = focus !== undefined
  const current = active === null ? null : countyPoints[active]
  // When zoomed, keep marks the same visual size by shrinking them in map units.
  const k = zoomed ? 1 / ZOOM : 1

  return (
    <div className={`relative aspect-[510/600] w-full ${className}`}>
      <svg
        viewBox={zoomed ? focusBox(focus) : FULL}
        className="absolute inset-0 size-full"
        role="img"
        aria-label={zoomed ? `Map locating ${shortName(countyPoints[focus].name)} County in Kenya` : 'Map of Kenya showing all 47 counties'}
      >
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
                <path
                  key={r}
                  d={`M${places.ocean[0] - 22 + r * 10} ${places.ocean[1] - 38 + r * 12}q6 -5 12 0t12 0t12 0`}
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


        <path d={shapes.border} className="fill-white stroke-ink/60" strokeWidth={1.3 * k} strokeLinejoin="round" />
        <path d={shapes.lakeTurkana} className="fill-[#d5e6ee] stroke-ink/20" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <path d={shapes.lakeVictoria} className="fill-[#d5e6ee] stroke-ink/20" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />

        {!zoomed && (
          <g>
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
          </g>
        )}


        {countyPoints.map((c, i) => {
          const isActive = i === active
          const dim = isDimmed?.(i) ?? false
          return (
            <g
              key={c.name}
              transform={`translate(${c.x} ${c.y})`}
              onPointerEnter={onHover ? () => onHover(i) : undefined}
              onPointerLeave={onHover ? () => onHover(null) : undefined}
              onClick={onSelect ? () => onSelect(i) : undefined}
              className={onSelect ? 'cursor-pointer' : undefined}
              opacity={dim ? 0.2 : 1}
            >
              <circle r={9 * k} fill="transparent" />
              <circle
                r={(isActive ? 6.5 : 4.2) * k}
                className={isActive ? 'fill-sun' : i === NAIROBI ? 'fill-forest-950' : 'fill-brand'}
                stroke="#fff"
                strokeWidth={1.4 * k}
              />
              {zoomed && (
                <text
                  x={8 * k}
                  y={3 * k}
                  className={isActive ? 'fill-sun font-bold' : 'fill-ink/60 font-semibold'}
                  style={{ fontSize: (isActive ? 13 : 9) * k }}
                >
                  {shortName(c.name)}
                </text>
              )}
            </g>
          )
        })}

        {!zoomed && (
          <text x={nairobi.x + 10} y={nairobi.y + 16} className="fill-forest-950 text-[8px] font-bold tracking-[0.18em] uppercase">
            Nairobi
          </text>
        )}
      </svg>

      {current && !zoomed && (
        <div
          style={{ left: `${(current.x / mapSize.width) * 100}%`, top: `${(current.y / mapSize.height) * 100}%` }}
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded bg-forest-950 px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-white"
        >
          <span className="mr-1.5 text-leaf tabular-nums">{pad3(current.code)}</span>
          {shortName(current.name)}
        </div>
      )}
    </div>
  )
}
