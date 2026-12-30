import { motion } from 'motion/react'
import type { PillarId } from '../data/counties'
import { pillars } from '../data/site'
import { easeOutExpo, inView } from '../lib/motion'

/** A small static temple: the five pillars on the Constitution, with some of them lit. */
export function MiniTemple({ lit, className = '' }: { lit: PillarId[]; className?: string }) {
  return (
    <div aria-hidden className={className}>
      <div className="mx-[-3%] aspect-[6/1] bg-forest-950 [clip-path:polygon(50%_0,100%_100%,0_100%)]" />
      <div className="mx-[-3%] mt-0.5 h-2 rounded-[2px] bg-forest-950" />
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={inView}
        variants={{ show: { transition: { staggerChildren: 0.08 } } }}
        className="mt-1 flex h-44 gap-[5%] px-[4%] sm:h-56"
      >
        {pillars.map((p) => {
          const on = lit.includes(p.id as PillarId)
          const Icon = p.icon
          return (
            <div key={p.id} className="flex flex-1 flex-col overflow-hidden">
              <motion.div
                variants={{ hidden: { y: '100%' }, show: { y: '0%', transition: { duration: 0.9, ease: easeOutExpo } } }}
                className="flex h-full flex-col"
              >
                <span className={`h-2 rounded-[1px] ${on ? 'bg-brand' : 'bg-ink/15'}`} />
                <span
                  className={`mx-[12%] flex flex-1 flex-col items-center justify-between py-3 ${on ? 'bg-leaf text-forest-950' : 'bg-ink/[0.06] text-ink/30'}`}
                  style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent 0 18%, rgba(7,20,14,0.07) 18% 22%)' }}
                >
                  <span className="font-display text-sm font-semibold">{p.number}</span>
                  <Icon className="size-4" />
                </span>
                <span className={`h-2 rounded-[1px] ${on ? 'bg-brand' : 'bg-ink/15'}`} />
              </motion.div>
            </div>
          )
        })}
      </motion.div>
      <div className="mt-1 h-2 rounded-[2px] bg-forest-950" />
      <div className="mx-[-3%] mt-0.5 flex h-6 items-center justify-center rounded-[2px] bg-paper-dark">
        <span className="text-[0.55rem] font-semibold tracking-[0.3em] text-ink/50 uppercase">Constitution of Kenya</span>
      </div>
    </div>
  )
}
