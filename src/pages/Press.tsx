import { AnimatePresence, motion } from 'motion/react'
import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CTASection } from '../components/CTASection'
import { PageHeader } from '../components/PageHeader'
import { PressCard } from '../components/PressCard'
import { press } from '../data/press'
import { easeOutExpo } from '../lib/motion'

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
        title="Official statements &"
        accent="communications."
        intro="Our positions on the issues that matter most to Kenya — on the record."
      />

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex w-fit gap-1 rounded-full border border-ink/10 bg-white p-1" role="tablist" aria-label="Filter by year">
              {years.map((y) => (
                <button
                  key={y}
                  type="button"
                  role="tab"
                  aria-selected={year === y}
                  onClick={() => {
                    setYear(y)
                    setVisible(PAGE)
                  }}
                  className={`relative rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    year === y ? 'text-white' : 'text-ink/60 hover:text-ink'
                  }`}
                >
                  {year === y && (
                    <motion.span
                      layoutId="year-pill"
                      className="absolute inset-0 rounded-full bg-forest-950"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative">{y}</span>
                </button>
              ))}
            </div>

            <label className="relative block md:w-80">
              <span className="sr-only">Search statements</span>
              <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-ink/40" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setVisible(PAGE)
                }}
                placeholder="Search statements…"
                className="w-full rounded-full border border-ink/10 bg-white py-3 pr-4 pl-11 outline-none transition-[border-color,box-shadow] focus:border-brand focus:ring-4 focus:ring-brand/15"
              />
            </label>
          </div>

          <p className="mt-6 text-sm text-muted" aria-live="polite">
            {results.length} statement{results.length === 1 ? '' : 's'}
          </p>

          <motion.div layout className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {results.slice(0, visible).map((item) => (
                <motion.div
                  key={item.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: easeOutExpo }}
                >
                  <PressCard item={item} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {results.length === 0 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-20 text-center text-muted">
              No statements match “{query}”.
            </motion.p>
          )}

          {visible < results.length && (
            <div className="mt-12 flex justify-center">
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => setVisible((v) => v + PAGE)}
                className="rounded-full border border-ink/15 px-8 py-3.5 font-semibold transition-colors hover:border-ink/40 hover:bg-ink/5"
              >
                Load more statements
              </motion.button>
            </div>
          )}
        </div>
      </section>
      <CTASection />
    </>
  )
}
