import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Button } from '../../components/Button'
import { formatDate, press, pressUrl } from '../../data/press'

/** The latest statement in full view, with the three before it listed alongside. */
export function News() {
  const [latest, ...rest] = press
  return (
    <section className="bg-paper-dark py-16 sm:py-24" aria-labelledby="news-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="news-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Latest statements
          </h2>
          <Button to="/press" variant="ghost-dark" icon={<ArrowRight className="size-4" />}>
            All statements
          </Button>
        </div>

        <div className="mt-10 grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-16">
          <article className="lg:col-span-7">
            <time dateTime={latest.date} className="text-sm text-muted">
              {formatDate(latest.date)}
            </time>
            <h3 className="font-display mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
              <a href={pressUrl(latest.slug)} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                {latest.title}
              </a>
            </h3>
            <p className="mt-4 line-clamp-2 text-lg leading-relaxed text-ink/80">{latest.excerpt}</p>
            <a
              href={pressUrl(latest.slug)}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 font-semibold text-brand underline-offset-4 hover:underline"
            >
              Read the full statement
              <ArrowUpRight className="size-4" />
            </a>
          </article>

          <ul className="divide-y divide-ink/15 lg:col-span-5 lg:-mt-5">
            {rest.slice(0, 3).map((item) => (
              <li key={item.slug}>
                <a href={pressUrl(item.slug)} target="_blank" rel="noreferrer" className="group block py-5">
                  <time dateTime={item.date} className="text-sm text-muted">
                    {formatDate(item.date)}
                  </time>
                  <span className="mt-1 block text-lg leading-snug font-semibold underline-offset-4 group-hover:underline">
                    {item.title}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
