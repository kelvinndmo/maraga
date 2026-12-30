import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { DraftNote } from '../components/DraftNote'
import { KenyaMap } from '../components/KenyaMap'
import { allCounties, countyBySlug, countyPath, neighboursOf, type County as CountyData, type PillarId } from '../data/counties'
import { issues } from '../data/issues'
import { pad3 } from '../data/kenya'
import { links, pillars } from '../data/site'
import { NotFound } from './NotFound'

export function County() {
  const { slug } = useParams()
  const county = countyBySlug(slug)
  return county ? <CountyView county={county} /> : <NotFound />
}

const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!

function CountyView({ county }: { county: CountyData }) {
  const usedPillars = [...new Set(county.plan.map((p) => p.pillar))]
  const related = issues.filter((i) => usedPillars.includes(i.pillar)).slice(0, 5)
  const prev = allCounties[(county.index + allCounties.length - 1) % allCounties.length]
  const next = allCounties[(county.index + 1) % allCounties.length]

  return (
    <>
      <section className="bg-forest-950 pt-24 pb-12 text-white sm:pt-28 sm:pb-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-sm text-white/65">
              <Link to="/counties" className="underline underline-offset-4 hover:text-white">
                Counties
              </Link>
              <span className="mx-2">/</span>
              {county.region}
            </nav>
            <p className="mt-6 text-sm font-semibold tracking-[0.08em] text-leaf uppercase">
              County {pad3(county.code)} of 047
            </p>
            <h1 className="font-display mt-3 text-4xl leading-[1.05] font-semibold sm:text-6xl">{county.display} County</h1>
            <p className="mt-4 max-w-xl text-xl leading-snug text-white/80">{county.tagline}</p>
            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/20 pt-6">
              {[
                ['Region', county.region],
                ['Headquarters', county.hq],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-white/60">{k}</dt>
                  <dd className="mt-0.5 text-lg font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to={`/join?county=${encodeURIComponent(county.name)}`} variant="light" icon={<ArrowRight className="size-4" />}>
                Volunteer in {county.display}
              </Button>
              <Button href={links.donate} variant="sun">
                Donate
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg bg-paper-dark p-4">
              <KenyaMap active={county.index} focus={county.index} className="mx-auto max-w-[24rem]" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-20" aria-labelledby="plan-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="plan-heading" className="font-display max-w-3xl text-3xl leading-tight font-semibold sm:text-4xl">
            What holds {county.display} back, and how we lift it up.
          </h2>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 className="text-sm font-semibold text-sun">What needs fixing</h3>
              <ul className="mt-3 border-t border-ink/15">
                {county.challenges.map((c) => (
                  <li key={c} className="border-b border-ink/15 py-4 text-lg leading-snug">
                    {c}
                  </li>
                ))}
              </ul>

              <h3 className="mt-10 text-sm font-semibold text-muted">What {county.display} has going for it</h3>
              <ul className="mt-3 border-t border-ink/15">
                {county.strengths.map((s) => (
                  <li key={s} className="border-b border-ink/15 py-3 text-ink/85">
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg bg-paper-dark p-6 sm:p-8 lg:self-start">
              <h3 className="text-sm font-semibold text-brand">Our plan for {county.display}</h3>
              <ol className="mt-5 space-y-5">
                {county.plan.map((item, i) => {
                  const pillar = pillarById(item.pillar)
                  return (
                    <li key={item.text} className="flex gap-4">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                        {i + 1}
                      </span>
                      <span>
                        <span className="block text-lg leading-snug">{item.text}</span>
                        <Link to={`/pillars#${pillar.id}`} className="mt-1 inline-block text-sm font-medium text-brand underline underline-offset-4">
                          Pillar {pillar.number}: {pillar.short}
                        </Link>
                      </span>
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>

          <DraftNote className="mt-8 max-w-2xl">
            This county profile is draft copy written from public information and the five pillars. The campaign
            must review it before launch.
          </DraftNote>
        </div>
      </section>

      <section className="bg-paper-dark py-14 sm:py-20" aria-labelledby="national-heading">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-4">
            <h2 id="national-heading" className="font-display text-3xl leading-tight font-semibold">
              Part of the national plan
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-ink/80">
              {county.display}’s plan draws on {usedPillars.length} of the five pillars, and on the fixes to these
              national problems.
            </p>
          </div>
          <ul className="border-t border-ink/15 lg:col-span-8">
            {related.map((issue) => (
              <li key={issue.id} className="border-b border-ink/15">
                <Link to={`/issues#${issue.id}`} className="group grid gap-1 py-4 sm:grid-cols-[10rem_1fr_1.5rem] sm:items-baseline sm:gap-6">
                  <span className="text-sm font-semibold text-brand">{issue.category}</span>
                  <span>
                    <span className="block text-lg font-semibold group-hover:text-brand">{issue.fix}</span>
                    <span className="block text-ink/70">{issue.problem}</span>
                  </span>
                  <ArrowRight className="hidden size-4 self-center text-ink/40 group-hover:text-brand sm:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold">Neighbouring counties</h2>
          <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {neighboursOf(county).map((n) => (
              <li key={n.slug}>
                <Link to={countyPath(n)} className="group flex h-full flex-col rounded-lg border border-ink/15 p-5 transition-colors hover:border-brand">
                  <span className="text-xl font-semibold underline-offset-4 group-hover:underline">{n.display}</span>
                  <span className="mt-1 line-clamp-2 text-sm text-muted">{n.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Other counties" className="mt-10 flex justify-between gap-4 border-t border-ink/15 pt-6">
            <Link to={countyPath(prev)} className="group flex items-center gap-2 font-semibold text-brand">
              <ArrowLeft className="size-4" />
              <span className="underline-offset-4 group-hover:underline">{prev.display}</span>
            </Link>
            <Link to={countyPath(next)} className="group flex items-center gap-2 font-semibold text-brand">
              <span className="underline-offset-4 group-hover:underline">{next.display}</span>
              <ArrowRight className="size-4" />
            </Link>
          </nav>
        </div>
      </section>
    </>
  )
}
