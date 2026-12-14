import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '../../components/Reveal'
import { formatDate, press, pressUrl } from '../../data/press'
import { easeOutExpo, inView } from '../../lib/motion'
import { trackSpotlight } from '../../lib/spotlight'

export function FeaturedStatement() {
  const latest = press[0]
  return (
    <section className="bg-paper pb-24 sm:pb-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">Latest communication</p>
            <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">Our voice on critical issues</h2>
          </div>
        </Reveal>

        <motion.a
          href={pressUrl(latest.slug)}
          target="_blank"
          rel="noreferrer"
          data-cursor="Read"
          onMouseMove={trackSpotlight}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: 1.1, ease: easeOutExpo }}
          className="group grain spotlight block overflow-hidden rounded-[2rem] bg-forest-900 [--spot:rgb(123_215_150/0.12)] p-8 text-white sm:p-14 lg:p-20"
        >
          <div
            aria-hidden
            className="absolute -top-32 -right-32 size-96 rounded-full bg-sun/30 blur-[100px] transition-transform duration-1000 ease-[var(--ease-out-expo)] group-hover:scale-125"
          />
          <span
            aria-hidden
            className="font-display pointer-events-none absolute -top-10 right-6 text-[18rem] leading-none text-white/[0.06] select-none sm:right-16"
          >
            “
          </span>

          <div className="relative flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full bg-sun px-3 py-1 font-semibold">Official Statement</span>
            <time dateTime={latest.date} className="text-white/60">
              {formatDate(latest.date)}
            </time>
          </div>

          <h3 className="font-display relative mt-8 max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
            {latest.title}
          </h3>
          <p className="relative mt-6 max-w-3xl text-lg leading-relaxed text-white/70">{latest.excerpt}</p>

          <span className="relative mt-10 inline-flex items-center gap-3 font-semibold">
            <span className="relative">
              Read the complete statement
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-leaf transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </span>
            <span className="flex size-10 items-center justify-center rounded-full bg-white text-forest-950 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-45">
              <ArrowUpRight className="size-5" />
            </span>
          </span>
        </motion.a>
      </div>
    </section>
  )
}
