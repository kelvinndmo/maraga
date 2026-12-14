import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Button } from '../../components/Button'
import { Eyebrow } from '../../components/Eyebrow'
import { PressCard } from '../../components/PressCard'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { press } from '../../data/press'
import { inView } from '../../lib/motion'

export function LatestPress() {
  return (
    <section className="bg-paper py-24 sm:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <Eyebrow>Official communications</Eyebrow>
            </Reveal>
            <h2 className="font-display mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
              <SplitText text="Latest press" /> <SplitText text="statements." delay={0.12} wordClassName="text-brand" />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <Button to="/press" variant="ghost-dark" icon={<ArrowRight className="size-4" />}>
              View all statements
            </Button>
          </Reveal>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={inView}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          {press.slice(1, 4).map((item) => (
            <PressCard key={item.slug} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
