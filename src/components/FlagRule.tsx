import { motion } from 'motion/react'
import { easeInOutQuart, inView } from '../lib/motion'

// The Kenyan flag's bands, top to bottom, with its white fimbriations (proportions 6:1:4:1:6).
const bands = [
  { color: '#000000', h: 'h-[5px]' },
  { color: '#ffffff', h: 'h-px' },
  { color: '#bb0000', h: 'h-[3px]' },
  { color: '#ffffff', h: 'h-px' },
  { color: '#006600', h: 'h-[5px]' },
]

/** A full-width ribbon in the colours of the flag that wipes in, band by band. */
export function FlagRule({ className = '' }: { className?: string }) {
  return (
    <motion.div
      aria-hidden
      initial="hidden"
      whileInView="show"
      viewport={inView}
      variants={{ show: { transition: { staggerChildren: 0.08 } } }}
      className={`flex flex-col ${className}`}
    >
      {bands.map((b, i) => (
        <motion.span
          key={i}
          className={`block origin-left ${b.h}`}
          style={{ backgroundColor: b.color }}
          variants={{
            hidden: { scaleX: 0 },
            show: { scaleX: 1, transition: { duration: 1.2, ease: easeInOutQuart } },
          }}
        />
      ))}
    </motion.div>
  )
}
