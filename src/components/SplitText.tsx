import { motion } from 'motion/react'
import type { ElementType } from 'react'
import { inView, riseVariable } from '../lib/motion'
import { useIntroDone } from '../lib/intro'

type SplitTextProps = {
  text: string
  as?: ElementType
  className?: string
  wordClassName?: string
  delay?: number
  stagger?: number
  /** Animate on mount (after the intro) instead of when scrolled into view. */
  immediate?: boolean
}

/**
 * Splits text into words; each rises from behind a mask while the variable font
 * swells from thin/condensed to its resting weight. Screen readers get the full string.
 */
export function SplitText({
  text,
  as: Tag = 'span',
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  immediate = false,
}: SplitTextProps) {
  const introDone = useIntroDone()
  const words = text.split(' ')
  const trigger = immediate
    ? { initial: 'hidden', animate: introDone ? 'show' : 'hidden' }
    : { initial: 'hidden', whileInView: 'show', viewport: inView }

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        {...trigger}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
            <motion.span className={`inline-block ${wordClassName ?? ''}`} variants={riseVariable}>
              {word}
              {i < words.length - 1 ? ' ' : ''}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}
