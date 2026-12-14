import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../components/Button'
import { Counter } from '../../components/Counter'
import { Eyebrow } from '../../components/Eyebrow'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { stats } from '../../data/site'
import { easeOutExpo, inView } from '../../lib/motion'
import { trackSpotlight } from '../../lib/spotlight'

// Years shouldn't get a thousands separator.
const yearFormat = (n: number) => String(Math.round(n))

export function Legacy() {
  return (
    <section className="relative bg-paper py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <Eyebrow>A record, not a promise</Eyebrow>
            </Reveal>
            <h2 className="font-display mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              <SplitText text="Integrity proven" />{' '}
              <SplitText text="where it mattered most." delay={0.15} wordClassName="text-brand" />
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pt-16">
            <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-muted">
              <p>
                As the 14th Chief Justice of Kenya, David Maraga led the first court in Africa to annul a presidential
                election — demonstrating unmatched judicial courage and independence.
              </p>
              <p>
                Under his leadership the Judiciary introduced digital e-filing, mobile courts for remote communities,
                and internal anti-corruption systems. Now he is asking Kenyans to bring that same fidelity to the
                Constitution to the presidency.
              </p>
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <Button to="/about" variant="ghost-dark" icon={<ArrowRight className="size-4" />}>
                Learn more about Maraga
              </Button>
            </Reveal>
          </div>
        </div>

        <motion.dl
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mt-20 grid gap-px overflow-hidden rounded-[2rem] border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              onMouseMove={trackSpotlight}
              variants={{
                hidden: { opacity: 0, y: 30 },
                show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
              }}
              className="spotlight group bg-paper p-8 transition-colors duration-500 hover:bg-white sm:p-10"
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-6xl font-semibold text-forest-950 sm:text-7xl">
                <Counter to={s.value} from={s.from} format={s.from > 0 ? yearFormat : undefined} />
                <span className="text-sun">{s.suffix}</span>
              </dd>
              <dd className="mt-4 max-w-[16rem] text-muted">{s.label}</dd>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand to-sun transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100"
              />
            </motion.div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
