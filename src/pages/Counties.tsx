import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { DraftNote } from '../components/DraftNote'
import { KenyaMap } from '../components/KenyaMap'
import { PageHeader } from '../components/PageHeader'
import { allCounties, countyPath, regions, type County, type Region } from '../data/counties'
import { pad3 } from '../data/kenya'
import { easeOutExpo } from '../lib/motion'
import { trackSpotlight } from '../lib/spotlight'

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
        title="47 counties."
        accent="A plan for each one."
        intro="Devolution was meant to bring government closer to you. Here is how each county will be uplifted under the five pillars, from the coast to the lake."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          {/* Map */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="rounded-[2rem] border border-ink/10 bg-paper-dark/60 p-4 sm:p-6">
                <KenyaMap
                  active={hovered}
                  onHover={setHovered}
                  onSelect={(i) => navigate(countyPath(allCounties[i]))}
                  isDimmed={(i) => !shown.has(i)}
                  className="mx-auto max-w-[30rem]"
                />
              </div>
              <p className="mt-4 text-center text-sm text-muted">
                Showing <span className="font-semibold text-ink tabular-nums">{visible.length}</span> of 47 counties ·
                tap a dot to open its plan
              </p>
            </div>
          </div>

          {/* Filters and list */}
          <div className="lg:col-span-7">
            <label className="relative block">
              <span className="sr-only">Search counties</span>
              <Search className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-ink/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by county, town or what it’s known for…"
                className="h-14 w-full rounded-full border border-ink/10 bg-white pr-12 pl-13 text-base text-ink outline-none transition-[border-color,box-shadow] placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-4 flex size-7 -translate-y-1/2 items-center justify-center rounded-full bg-ink/5 text-ink/60 hover:bg-ink/10"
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
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${on ? 'text-white' : 'text-ink/70 hover:text-ink'}`}
                  >
                    {on && (
                      <motion.span
                        layoutId="region-pill"
                        className="absolute inset-0 rounded-full bg-forest-950"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {!on && <span className="absolute inset-0 rounded-full border border-ink/10" />}
                    <span className="relative">
                      {r}
                      <span className={`ml-1.5 tabular-nums ${on ? 'text-leaf' : 'text-ink/35'}`}>
                        {r === 'All' ? 47 : counts[r]}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>

            <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((c) => (
                  <motion.li
                    key={c.slug}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.4, ease: easeOutExpo }}
                  >
                    <Link
                      to={countyPath(c)}
                      onMouseEnter={() => setHovered(c.index)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(c.index)}
                      onBlur={() => setHovered(null)}
                      onMouseMove={trackSpotlight}
                      data-cursor="Open"
                      className={`spotlight group flex h-full flex-col rounded-[1.5rem] border bg-white p-6 transition-[border-color,transform] duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 ${
                        hovered === c.index ? 'border-brand/50' : 'border-ink/10'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-semibold tracking-[0.12em] uppercase">
                        <span className="text-sun tabular-nums">{pad3(c.code)}</span>
                        <span className="text-muted">{c.region}</span>
                      </div>
                      <h3 className="font-display mt-4 text-3xl leading-tight font-semibold">{c.display}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{c.tagline}</p>
                      <ul className="mt-5 flex flex-wrap gap-1.5">
                        {c.strengths.map((s) => (
                          <li key={s} className="rounded-full bg-paper px-2.5 py-1 text-xs font-medium text-ink/70">
                            {s}
                          </li>
                        ))}
                      </ul>
                      <span className="mt-auto flex items-center gap-1.5 pt-6 text-sm font-semibold text-brand">
                        See the plan
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            {visible.length === 0 && (
              <div className="mt-10 rounded-[1.5rem] border border-dashed border-ink/15 p-10 text-center">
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
