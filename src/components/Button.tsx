import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import type { MouseEvent, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { RollText } from './RollText'

type Variant = 'primary' | 'sun' | 'light' | 'ghost' | 'ghost-dark'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-brand-bright shadow-[0_10px_30px_-10px_rgba(31,138,69,0.7)]',
  sun: 'bg-sun text-white hover:bg-sun-soft shadow-[0_10px_30px_-10px_rgba(229,65,47,0.7)]',
  light: 'bg-paper text-forest-950 hover:bg-white',
  ghost: 'border border-white/25 text-white hover:border-white/60 hover:bg-white/5',
  'ghost-dark': 'border border-ink/15 text-ink hover:border-ink/40 hover:bg-ink/5',
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  className?: string
  /** Classes for the magnetic wrapper around router links (e.g. flex-1 to fill a row). */
  wrapperClassName?: string
  icon?: ReactNode
  disabled?: boolean
}

/**
 * Pill button with a subtle magnetic pull toward the cursor; on hover the label rolls
 * and the arrow slides through. Renders a router Link, an external anchor, or a button.
 */
export function Button({
  children,
  variant = 'primary',
  to,
  href,
  type = 'button',
  onClick,
  className = '',
  wrapperClassName = '',
  icon,
  disabled,
}: ButtonProps) {
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 })

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const onLeave = () => {
    x.set(0)
    y.set(0)
  }

  const cls = `group relative inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 disabled:opacity-60 ${variants[variant]} ${className}`

  const content = (
    <>
      <RollText>{children}</RollText>
      {icon && (
        <span className="relative flex size-5 items-center justify-center overflow-hidden">
          <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-[150%]">
            {icon}
          </span>
          <span className="absolute -translate-x-[150%] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-0">
            {icon}
          </span>
        </span>
      )}
    </>
  )

  const motionProps = {
    style: { x: sx, y: sy },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    whileTap: { scale: 0.96 },
    className: cls,
  }

  if (to) {
    return (
      <motion.div {...motionProps} className={`inline-flex ${wrapperClassName}`}>
        <Link to={to} className={cls}>
          {content}
        </Link>
      </motion.div>
    )
  }
  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noreferrer" {...motionProps}>
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
      {content}
    </motion.button>
  )
}
