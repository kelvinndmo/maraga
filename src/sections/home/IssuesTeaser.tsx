import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button'
import { issues } from '../../data/issues'

/** The ten fixes as tiles; the detail lives on the Issues page. */
export function IssuesTeaser() {
  return (
    <section className="bg-paper-dark py-16 sm:py-24" aria-labelledby="issues-teaser-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="issues-teaser-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Ten problems. Ten fixes.
          </h2>
          <Button to="/issues" variant="ghost-dark" icon={<ArrowRight className="size-4" />}>
            See the plan
          </Button>
        </div>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-5">
          {issues.map((issue) => {
            const Icon = issue.icon
            return (
              <li key={issue.id} className="flex">
                <Link to={`/issues#${issue.id}`} className="group flex w-full flex-col bg-white p-5 transition-colors hover:bg-forest-950 hover:text-white">
                  <Icon className="size-7 text-brand group-hover:text-leaf" />
                  <span className="mt-8 text-sm text-muted group-hover:text-white/70">{issue.category}</span>
                  <span className="mt-1 text-lg leading-snug font-semibold">{issue.fix}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
