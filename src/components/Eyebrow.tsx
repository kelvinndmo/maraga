import type { ReactNode } from 'react'

type EyebrowProps = { children: ReactNode; tone?: 'light' | 'dark'; className?: string }

/** Small label above a heading. */
export function Eyebrow({ children, tone = 'dark', className = '' }: EyebrowProps) {
  return (
    <span
      className={`block text-sm font-semibold tracking-[0.08em] uppercase ${tone === 'light' ? 'text-leaf' : 'text-brand'} ${className}`}
    >
      {children}
    </span>
  )
}
