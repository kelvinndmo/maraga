import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button'
import { pillars } from '../../data/site'

/** The five campaign pillars, each linking to its section of the Pillars page. */
export function PillarsList() {
  return (
    <section className="bg-forest-950 py-16 text-white sm:py-24" aria-labelledby="pillars-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="pillars-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Five pillars.
          </h2>
          <Button to="/pillars" variant="ghost" icon={<ArrowRight className="size-4" />}>
            The full plan
          </Button>
        </div>

        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {pillars.map((p) => {
            const Icon = p.icon
            return (
              <li key={p.id} className="flex">
                <Link
                  to={`/pillars#${p.id}`}
                  className="group flex w-full flex-col rounded-lg border border-white/20 p-5 transition-colors hover:border-leaf hover:bg-white/5 lg:min-h-56"
                >
                  <span className="flex items-center justify-between">
                    <span className="font-display text-4xl font-semibold text-leaf tabular-nums">{p.number}</span>
                    <Icon className="size-7 text-white/60 group-hover:text-leaf" />
                  </span>
                  <span className="mt-auto pt-8 text-xl leading-snug font-semibold">{p.short}</span>
                </Link>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
