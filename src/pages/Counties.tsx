import { ArrowRight, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { DraftNote } from '../components/DraftNote'
import { KenyaMap } from '../components/KenyaMap'
import { PageHeader } from '../components/PageHeader'
import { allCounties, countyPath, regions, type County, type Region } from '../data/counties'
import { pad3 } from '../data/kenya'

const matches = (c: County, q: string) =>
  [c.display, c.name, c.hq, c.region, c.tagline, ...c.strengths].join(' ').toLowerCase().includes(q)

export function Counties() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [region, setRegion] = useState<Region | 'All'>('All')
  const [hovered, setHovered] = useState<number | null>(null)

  const q = query.trim().toLowerCase()
  const visible = useMemo(
    () => allCounties.filter((c) => (region === 'All' || c.region === region) && (!q || matches(c, q))),
    [region, q],
  )
  const shown = new Set(visible.map((c) => c.index))
  const counts = useMemo(
    () => Object.fromEntries(regions.map((r) => [r, allCounties.filter((c) => c.region === r).length])),
    [],
  )

  return (
    <>
      <PageHeader
        eyebrow="Every county, uplifted"
        title="47 counties. A plan for each one."
        intro="Devolution was meant to bring government closer to you. Here is how each county will be uplifted under the five pillars, from the coast to the lake."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Map */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-lg bg-paper-dark p-4 sm:p-6">
                <KenyaMap
                  active={hovered}
                  onHover={setHovered}
                  onSelect={(i) => navigate(countyPath(allCounties[i]))}
                  isDimmed={(i) => !shown.has(i)}
                  className="mx-auto max-w-[30rem]"
                />
              </div>
              <p className="mt-4 text-center text-sm text-muted">
                Showing <span className="font-semibold text-ink tabular-nums">{visible.length}</span> of 47 counties.
                Select a dot to open its plan.
              </p>
            </div>
          </div>

          {/* Filters and list */}
          <div className="lg:col-span-7">
            <label className="relative block">
              <span className="sr-only">Search counties</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-ink/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by county, town or what it’s known for"
                className="h-12 w-full rounded-md border border-ink/30 bg-white pr-12 pl-11 text-base text-ink outline-none placeholder:text-ink/45 focus:border-brand focus:ring-2 focus:ring-brand/25"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 flex size-7 -translate-y-1/2 items-center justify-center rounded text-ink/60 hover:bg-ink/10"
                >
                  <X className="size-4" />
                </button>
              )}
            </label>

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by region">
              {(['All', ...regions] as const).map((r) => {
                const on = region === r
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    aria-pressed={on}
                    className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
                      on ? 'border-forest-950 bg-forest-950 text-white' : 'border-ink/20 text-ink/75 hover:bg-ink/5'
                    }`}
                  >
                    {r}
                    <span className={`ml-1.5 tabular-nums ${on ? 'text-white/70' : 'text-muted'}`}>
                      {r === 'All' ? 47 : counts[r]}
                    </span>
                  </button>
                )
              })}
            </div>

            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {visible.map((c) => (
                <li key={c.slug}>
                  <Link
                    to={countyPath(c)}
                    onMouseEnter={() => setHovered(c.index)}
                    onMouseLeave={() => setHovered(null)}
                    onFocus={() => setHovered(c.index)}
                    onBlur={() => setHovered(null)}
                    className="group flex h-full flex-col rounded-lg border border-ink/15 bg-white p-5 transition-colors hover:border-brand"
                  >
                    <div className="flex items-center justify-between text-sm text-muted">
                      <span className="tabular-nums">County {pad3(c.code)}</span>
                      <span>{c.region}</span>
                    </div>
                    <h3 className="font-display mt-2 text-2xl leading-tight font-semibold underline-offset-4 group-hover:underline">
                      {c.display}
                    </h3>
                    <p className="mt-1.5 leading-relaxed text-ink/75">{c.tagline}</p>
                    <p className="mt-3 text-sm text-muted">{c.strengths.join(' · ')}</p>
                    <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-brand">
                      See the plan
                      <ArrowRight className="size-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {visible.length === 0 && (
              <div className="mt-8 rounded-lg border border-ink/15 p-8 text-center">
                <p className="font-display text-2xl font-semibold">No county matches “{query}”.</p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setRegion('All')
                  }}
                  className="mt-4 text-sm font-semibold text-brand underline-offset-4 hover:underline"
                >
                  Show all 47
                </button>
              </div>
            )}
            <DraftNote className="mt-8">
              County profiles are draft copy written from public information and the five pillars. The campaign must
              review them before launch.
            </DraftNote>
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
