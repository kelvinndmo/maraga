import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'sun' | 'light' | 'ghost' | 'ghost-dark'

const variants: Record<Variant, string> = {
  primary: 'bg-brand text-white hover:bg-forest-700',
  sun: 'bg-sun text-white hover:bg-sun-soft',
  light: 'bg-white text-forest-950 hover:bg-paper-dark',
  ghost: 'border border-white/40 text-white hover:bg-white/10',
  'ghost-dark': 'border border-ink/25 text-ink hover:bg-ink/5',
}

type ButtonProps = {
  children: ReactNode
  variant?: Variant
  to?: string
  href?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  className?: string
  /** Extra classes for router links that must fill a row (e.g. flex-1). */
  wrapperClassName?: string
  icon?: ReactNode
  disabled?: boolean
}

/** Renders a router Link, an external anchor, or a button, all with the same look. */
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
  const cls = `inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-[0.95rem] font-semibold transition-colors disabled:opacity-60 ${variants[variant]} ${className} ${wrapperClassName}`
  const content = (
    <>
      {children}
      {icon}
    </>
  )
  if (to) {
    return (
      <Link to={to} className={cls}>
        {content}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {content}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {content}
    </button>
  )
}
