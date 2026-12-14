import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useRef } from 'react'

type ScrollQuoteProps = {
  quote: string
  cite: string
  /** Words (lowercased, punctuation stripped) to tint as they light up. */
  highlight?: string[]
}

/** A pull quote whose words light up one by one as it scrolls through the viewport. */
export function ScrollQuote({ quote, cite, highlight = [] }: ScrollQuoteProps) {
  const ref = useRef<HTMLQuoteElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = quote.split(' ')

  return (
    <figure className="mx-auto max-w-5xl">
      <blockquote ref={ref} className="font-display text-3xl leading-[1.2] font-semibold sm:text-5xl lg:text-6xl" aria-label={quote}>
        <span aria-hidden>
          {words.map((word, i) => {
            const start = i / words.length
            const end = start + 1 / words.length
            const key = word.toLowerCase().replace(/[^a-z]/g, '')
            return (
              <Word key={i} progress={scrollYProgress} range={[start, end]} accent={highlight.includes(key)}>
                {word}
              </Word>
            )
          })}
        </span>
      </blockquote>
      <figcaption className="mt-10 flex items-center gap-4 text-white/60">
        <span className="h-px w-12 bg-sun" />
        {cite}
      </figcaption>
    </figure>
  )
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: string
  progress: MotionValue<number>
  range: [number, number]
  accent: boolean
}) {
  const opacity = useTransform(progress, range, [0.15, 1])
  const y = useTransform(progress, range, [8, 0])
  return (
    <motion.span style={{ opacity, y }} className={`mr-[0.25em] inline-block ${accent ? 'text-leaf' : ''}`}>
      {children}
    </motion.span>
  )
}
