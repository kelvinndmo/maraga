import { PenLine } from 'lucide-react'
import type { ReactNode } from 'react'

/**
 * Flags copy that still needs the campaign's sign-off. Renders only in development
 * (`npm run dev`), so it never ships in a production build.
 */
export function DraftNote({ children, className = '', tone = 'light' }: { children: ReactNode; className?: string; tone?: 'light' | 'dark' }) {
  if (!import.meta.env.DEV) return null
  const colors = tone === 'dark' ? 'border-sun/40 bg-sun/10 text-white/80' : 'border-sun/30 bg-sun/5 text-ink/70'
  return (
    <p className={`flex items-start gap-2.5 rounded-2xl border border-dashed px-4 py-3 text-xs leading-relaxed ${colors} ${className}`}>
      <PenLine className="mt-px size-3.5 shrink-0 text-sun" />
      <span>
        <strong className="font-semibold text-sun">Draft (dev only): </strong>
        {children}
      </span>
    </p>
  )
}
