import type { Transition, Variants } from 'motion/react'

export const easeOutExpo = [0.16, 1, 0.3, 1] as const
export const easeInOutQuart = [0.76, 0, 0.24, 1] as const

export const springSoft: Transition = { type: 'spring', stiffness: 120, damping: 20, mass: 0.6 }

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

export const inView = { once: true, margin: '0px 0px -12% 0px' } as const

/**
 * Bricolage Grotesque is variable on weight and width. Text "inflates" from thin and
 * condensed to its resting shape as it rises into view.
 */
export const fvThin = "'wght' 200, 'wdth' 75"
export const fvRest = "'wght' 600, 'wdth' 100"
export const fvHover = "'wght' 800, 'wdth' 78"

export const riseVariable: Variants = {
  hidden: { y: '110%', fontVariationSettings: fvThin },
  show: { y: '0%', fontVariationSettings: fvRest, transition: { duration: 1.1, ease: easeOutExpo } },
  exit: { y: '-110%', fontVariationSettings: fvHover, transition: { duration: 0.5, ease: easeInOutQuart } },
}
