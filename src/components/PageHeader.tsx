import type { ReactNode } from 'react'
import { Eyebrow } from './Eyebrow'

type PageHeaderProps = {
  eyebrow: string
  title: string
  accent?: string
  intro?: ReactNode
  children?: ReactNode
}

/** Header used at the top of every inner page. */
export function PageHeader({ eyebrow, title, accent, intro, children }: PageHeaderProps) {
  return (
    <section className="bg-forest-950 pt-28 pb-12 text-white sm:pt-36 sm:pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Eyebrow tone="light">{eyebrow}</Eyebrow>
        <h1 className="font-display mt-4 max-w-4xl text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
          {title}
          {accent && ` ${accent}`}
        </h1>
        {intro && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</div>}
        {children}
      </div>
    </section>
  )
}
