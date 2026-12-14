import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { images } from '../../data/site'

/**
 * A framed photo that opens out to full-bleed as you scroll, the tenure years sliding
 * apart to make room, before the line from the About page settles over it.
 */
export function ImageExpand() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.6],
    ['inset(20% 24% 20% 24% round 2rem)', 'inset(0% 0% 0% 0% round 0rem)'],
  )
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.3, 1])
  const shade = useTransform(scrollYProgress, [0.4, 0.75], [0, 0.7])
  const leftX = useTransform(scrollYProgress, [0, 0.5], ['0vw', '-30vw'])
  const rightX = useTransform(scrollYProgress, [0, 0.5], ['0vw', '30vw'])
  const sideOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const quoteY = useTransform(scrollYProgress, [0.55, 0.9], [80, 0])
  const quoteOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1])

  return (
    <section ref={ref} className="relative h-[240vh] bg-paper" aria-label="A man of integrity">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0">
          <motion.img
            src={images.speaking}
            alt="David Maraga addressing a gathering"
            style={{ scale }}
            className="h-full w-full object-cover object-[50%_25%]"
            loading="lazy"
          />
          <motion.div style={{ opacity: shade }} className="grain absolute inset-0 bg-forest-950" />
        </motion.div>

        <motion.div
          style={{ x: leftX, opacity: sideOpacity }}
          className="absolute top-1/2 left-[4%] -translate-y-1/2 text-forest-950 lg:left-[8%]"
        >
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">Sworn in</p>
          <p className="font-display text-5xl font-semibold sm:text-7xl">2016</p>
        </motion.div>
        <motion.div
          style={{ x: rightX, opacity: sideOpacity }}
          className="absolute top-1/2 right-[4%] -translate-y-1/2 text-right text-forest-950 lg:right-[8%]"
        >
          <p className="text-xs font-semibold tracking-[0.14em] text-brand uppercase">Retired</p>
          <p className="font-display text-5xl font-semibold sm:text-7xl">2021</p>
        </motion.div>

        <motion.div
          style={{ y: quoteY, opacity: quoteOpacity }}
          className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white"
        >
          <p className="text-xs font-semibold tracking-[0.2em] text-leaf uppercase">14th Chief Justice of Kenya</p>
          <p className="font-display mt-6 max-w-5xl text-4xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
            A man of integrity for a time that <span className="text-leaf">demands character.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
