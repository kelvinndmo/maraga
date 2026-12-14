import { motion, type HTMLMotionProps } from 'motion/react'
import { easeOutExpo, inView } from '../lib/motion'

type RevealProps = HTMLMotionProps<'div'> & {
  delay?: number
  y?: number
}

/** Lifts its children into place, out of a soft blur, the first time they scroll into view. */
export function Reveal({ delay = 0, y = 32, children, ...rest }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={inView}
      transition={{ duration: 1, delay, ease: easeOutExpo }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
