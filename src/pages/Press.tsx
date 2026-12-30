import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CTASection } from '../components/CTASection'
import { PageHeader } from '../components/PageHeader'
import { PressCard } from '../components/PressCard'
import { press } from '../data/press'

const PAGE = 9
const years = ['All', ...Array.from(new Set(press.map((p) => p.date.slice(0, 4))))]

export function Press() {
  const [year, setYear] = useState('All')
  const [query, setQuery] = useState('')
  const [visible, setVisible] = useState(PAGE)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return press.filter(
      (p) =>
        (year === 'All' || p.date.startsWith(year)) &&
        (!q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q)),
    )
  }, [year, query])

  return (
    <>
      <PageHeader
        eyebrow="Press statements"
        title="Official statements and communications."
        intro="Our positions on the issues that matter most to Kenya, on the record."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex w-fit gap-1" role="group" aria-label="Filter by year">
              {years.map((y) => (
                <button
                  key={y}
                  type="button"
                  aria-pressed={year === y}
                  onClick={() => {
                    setYear(y)
                    setVisible(PAGE)
                  }}
                  className={`rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                    year === y ? 'bg-forest-950 text-white' : 'text-ink/70 hover:bg-ink/5'
                  }`}
                >
                  {y}
                </button>
              ))}
            </div>

            <label className="relative block md:w-80">
              <span className="sr-only">Search statements</span>
              <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink/50" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setVisible(PAGE)
                }}
                placeholder="Search statements"
                className="w-full rounded-md border border-ink/30 bg-white py-2.5 pr-4 pl-10 outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
              />
            </label>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {results.length} statement{results.length === 1 ? '' : 's'}
          </p>

          <div className="mt-4 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {results.slice(0, visible).map((item) => (
              <PressCard key={item.slug} item={item} />
            ))}
          </div>

          {results.length === 0 && <p className="py-16 text-center text-muted">No statements match “{query}”.</p>}

          {visible < results.length && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE)}
                className="rounded-md border border-ink/25 px-6 py-3 font-semibold transition-colors hover:bg-ink/5"
              >
                Show more statements
              </button>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}
