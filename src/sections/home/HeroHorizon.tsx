import { motion, useReducedMotion, useTransform, type MotionValue, type Variants } from 'motion/react'
import { easeOutExpo } from '../../lib/motion'

// Umbrella thorn acacia, drawn with its base at the origin (about 150 wide, 100 tall).
const acacia =
  'M-75 -78C-70 -90 -48 -96 -25 -94C-10 -100 12 -100 28 -95C50 -97 72 -90 76 -80C78 -74 70 -71 60 -72C40 -70 20 -73 0 -71C-20 -73 -45 -69 -62 -71C-74 -70 -79 -74 -75 -78Z' +
  'M-3 0L-2.5 -28C-3 -40 -14 -52 -34 -72L-29 -73C-15 -58 -5 -48 -1 -40C2 -50 14 -60 30 -73L35 -72C18 -56 5 -42 3.5 -28L4 0Z' +
  'M-1 -40L-1.5 -72L2 -72L1.5 -40Z'

// Mount Kenya's massif with the jagged Batian and Nelion summit, and its snowfields.
const mountain =
  'M90 320L210 262C250 244 280 226 318 196L352 160L372 136L386 112L398 124L410 92L422 116L436 106L452 140L490 178C540 214 600 246 680 280L790 320Z'
const snow = 'M376 132L386 112L398 124L410 92L422 116L436 106L446 128L434 124L424 136L412 116L402 138L392 128L384 140Z'
const ridge =
  'M0 320L0 252C110 236 190 262 300 250C420 236 520 258 640 244C780 228 870 262 1010 252C1130 244 1230 222 1330 238C1385 246 1420 242 1440 238L1440 320Z'
const ground =
  'M0 320L0 292C180 282 360 298 560 290C760 282 900 300 1100 290C1250 282 1360 292 1440 288L1440 320Z'

const trees = [
  { x: 150, y: 300, s: 0.9 },
  { x: 610, y: 296, s: 0.55 },
  { x: 1010, y: 300, s: 1.25 },
  { x: 1215, y: 296, s: 0.7 },
  { x: 1340, y: 302, s: 0.45 },
]

const layerIn = (delay: number): Variants => ({
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 1.6, delay, ease: easeOutExpo } },
})

type Props = { pointer: MotionValue<number>; progress: MotionValue<number> }

/** Layered silhouettes along the bottom of the hero; each layer drifts by a different amount. */
export function HeroHorizon({ pointer, progress }: Props) {
  const reduce = useReducedMotion()
  const k = reduce ? 0 : 1
  const farX = useTransform(pointer, (v) => v * -10 * k)
  const midX = useTransform(pointer, (v) => v * -22 * k)
  const nearX = useTransform(pointer, (v) => v * -40 * k)
  const farY = useTransform(progress, [0, 1], [0, 30 * k])
  const midY = useTransform(progress, [0, 1], [0, 60 * k])
  const nearY = useTransform(progress, [0, 1], [0, 100 * k])

  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 320"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[34svh] max-h-[22rem] min-h-[11rem] w-full"
    >
      <defs>
        <linearGradient id="horizon-haze" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#174a31" stopOpacity="0.75" />
          <stop offset="1" stopColor="#0f2e1f" stopOpacity="0.95" />
        </linearGradient>
      </defs>

      <motion.g variants={layerIn(0.5)}>
        {/* Shifted right so the peak sits in the gap between the copy and the portrait */}
        <motion.g style={{ x: farX, y: farY }}>
          <g transform="translate(250 0)">
            <path d={mountain} fill="url(#horizon-haze)" />
            <path d={snow} fill="#ffffff" fillOpacity="0.14" />
            {/* A few birds riding the thermals off the mountain */}
            {[
              { x: 520, y: 120, d: 0 },
              { x: 548, y: 108, d: 0.4 },
              { x: 566, y: 128, d: 0.8 },
            ].map((b) => (
              <motion.path
                key={b.x}
                d={`M${b.x - 7} ${b.y}q4 -4 7 0q3 -4 7 0`}
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.28"
                strokeWidth="1.4"
                strokeLinecap="round"
                animate={reduce ? undefined : { x: [0, 26, 0], y: [0, -6, 0] }}
                transition={{ duration: 9, delay: b.d, repeat: Infinity, ease: 'easeInOut' }}
              />
            ))}
          </g>
        </motion.g>
      </motion.g>

      <motion.g variants={layerIn(0.65)}>
        <motion.g style={{ x: midX, y: midY }}>
          <path d={ridge} fill="#0f2e1f" />
        </motion.g>
      </motion.g>

      <motion.g variants={layerIn(0.8)}>
        <motion.g style={{ x: nearX, y: nearY }}>
          <path d={ground} fill="#07140e" />
          {trees.map((t) => (
            <path key={t.x} d={acacia} fill="#07140e" transform={`translate(${t.x} ${t.y}) scale(${t.s})`} />
          ))}
        </motion.g>
      </motion.g>
    </svg>
  )
}
