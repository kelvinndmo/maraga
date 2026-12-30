import { ArrowUpRight } from 'lucide-react'
import { formatDate, pressUrl, type PressStatement } from '../data/press'

export function PressCard({ item }: { item: PressStatement }) {
  return (
    <a
      href={pressUrl(item.slug)}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-lg border border-ink/15 bg-white p-6 transition-colors hover:border-brand"
    >
      <time dateTime={item.date} className="text-sm text-muted">
        {formatDate(item.date)}
      </time>
      <h3 className="font-display mt-2 text-xl leading-snug font-semibold underline-offset-4 group-hover:underline">{item.title}</h3>
      <p className="mt-3 line-clamp-4 text-ink/75">{item.excerpt}</p>
      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
        Read the full statement
        <ArrowUpRight className="size-4" />
      </span>
    </a>
  )
}
