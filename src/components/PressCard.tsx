import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { formatDate, pressUrl, type PressStatement } from '../data/press'
import { easeOutExpo } from '../lib/motion'
import { trackSpotlight } from '../lib/spotlight'

export function PressCard({ item }: { item: PressStatement }) {
  return (
    <motion.a
      href={pressUrl(item.slug)}
      target="_blank"
      rel="noreferrer"
      data-cursor="Read"
      onMouseMove={trackSpotlight}
      layout
      variants={{
        hidden: { opacity: 0, y: 40 },
        show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeOutExpo } },
      }}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="spotlight group flex h-full flex-col rounded-[1.75rem] border border-ink/10 bg-white p-7 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgba(10,31,21,0.35)] sm:p-8"
    >
      <div className="flex items-center justify-between text-sm">
        <span className="rounded-full bg-brand/10 px-3 py-1 font-medium text-brand">Press Release</span>
        <time dateTime={item.date} className="text-muted">
          {formatDate(item.date)}
        </time>
      </div>
      <h3 className="font-display mt-6 text-2xl leading-snug font-semibold text-forest-950">{item.title}</h3>
      <p className="mt-4 line-clamp-4 text-muted">{item.excerpt}</p>
      <span className="mt-auto flex items-center gap-2 pt-8 text-sm font-semibold text-forest-950">
        Read full statement
        <span className="flex size-8 items-center justify-center rounded-full bg-forest-950 text-white transition-all duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45 group-hover:bg-sun">
          <ArrowUpRight className="size-4" />
        </span>
      </span>
    </motion.a>
  )
}
