import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, Heart } from 'lucide-react'
import { useRef } from 'react'
import { links } from '../data/site'
import { Button } from './Button'
import { SplitText } from './SplitText'

/** Closing call-to-action band: a red sun that rises as you scroll toward it. */
export function CTASection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const sunY = useTransform(scrollYProgress, [0, 1], ['55%', '0%'])
  const sunScale = useTransform(scrollYProgress, [0, 1], [0.7, 1])

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-forest-900 py-28 text-white sm:py-40">
      <motion.div
        aria-hidden
        style={{ y: sunY, scale: sunScale }}
        className="pointer-events-none absolute -bottom-[38rem] left-1/2 size-[56rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_50%_40%,#ff6b4a,#e5412f_45%,#a3251a_80%)] opacity-90"
      />
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path d="M0 90c240-60 480-70 720-30s480 40 720-10v110H0z" fill="#1f8a45" />
        <path d="M0 120c260-50 520-50 760-15s460 30 680-5v60H0z" fill="#134029" />
      </svg>

      <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="font-display text-5xl leading-[1.02] font-semibold sm:text-7xl">
          <SplitText text="Kenya’s future is" /> <SplitText text="yours to write." delay={0.2} wordClassName="text-leaf" />
        </h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto mt-6 max-w-xl text-lg text-white/75"
        >
          Whether you volunteer your time or contribute financially, every effort makes a difference.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 pb-16"
        >
          <Button to="/join" variant="light" icon={<ArrowRight className="size-4" />}>
            Volunteer with us
          </Button>
          <Button href={links.donate} variant="ghost" icon={<Heart className="size-4" />}>
            Donate now
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
