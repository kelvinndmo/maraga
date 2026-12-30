import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { PageHeader } from '../components/PageHeader'
import { allCounties } from '../data/counties'
import { issues } from '../data/issues'
import { pillars, type Pillar } from '../data/site'
import { useHashScroll } from '../lib/hash'

export function Pillars() {
  useHashScroll()
  return (
    <>
      <PageHeader
        eyebrow="Our campaign pillars"
        title="The plan to rebuild a better Kenya."
        intro="The core principles and detailed plans that will guide our mission to build a better future."
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:px-8">
        <aside className="hidden lg:col-span-3 lg:block">
          <nav className="sticky top-24" aria-label="Pillars">
            <p className="text-sm font-semibold text-muted">On this page</p>
            <ol className="mt-3 border-l border-ink/15">
              {pillars.map((p) => (
                <li key={p.id}>
                  <a href={`#${p.id}`} className="-ml-px block border-l-2 border-transparent py-2 pl-4 font-medium text-ink/75 hover:border-brand hover:text-brand">
                    <span className="text-muted tabular-nums">{p.number}</span> {p.short}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {pillars.map((p) => (
            <PillarBlock key={p.id} pillar={p} />
          ))}
        </div>
      </div>
      <CTASection />
    </>
  )
}

function PillarBlock({ pillar }: { pillar: Pillar }) {
  const Icon = pillar.icon
  const tackles = issues.filter((i) => i.pillar === pillar.id)
  const countyCount = allCounties.filter((c) => c.plan.some((p) => p.pillar === pillar.id)).length

  return (
    <article id={pillar.id} className="scroll-mt-24 border-b border-ink/15 pb-12 not-first:pt-12" aria-labelledby={`${pillar.id}-title`}>
      <p className="flex items-center gap-2.5 text-sm font-semibold tracking-[0.08em] text-brand uppercase">
        <Icon className="size-5" />
        Pillar {pillar.number}
      </p>
      <h2 id={`${pillar.id}-title`} className="font-display mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
        {pillar.title}
      </h2>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink/80">{pillar.summary}</p>

      <h3 className="mt-8 text-sm font-semibold text-muted">What it covers</h3>
      <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
        {pillar.points.map((point) => (
          <li key={point} className="border-t border-ink/15 py-3">
            {point}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[0.95rem]">
        <span className="font-semibold text-muted">Issues it fixes:</span>
        {tackles.map((issue) => (
          <Link key={issue.id} to={`/issues#${issue.id}`} className="font-medium text-brand underline underline-offset-4">
            {issue.category}
          </Link>
        ))}
        <Link to="/counties" className="inline-flex items-center gap-1.5 font-medium text-brand underline-offset-4 hover:underline sm:ml-auto">
          Used in {countyCount} county plans
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  )
}
