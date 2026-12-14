import type { ReactNode } from 'react'

type EyebrowProps = { children: ReactNode; tone?: 'light' | 'dark'; className?: string }

export function Eyebrow({ children, tone = 'dark', className = '' }: EyebrowProps) {
  const color = tone === 'light' ? 'text-leaf border-white/15 bg-white/5' : 'text-brand border-brand/20 bg-brand/5'
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase ${color} ${className}`}
    >
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-sun opacity-75" />
        <span className="relative inline-flex size-1.5 rounded-full bg-sun" />
      </span>
      {children}
    </span>
  )
}
