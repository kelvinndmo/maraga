import { ArrowRight, ChevronDown } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Button } from '../../components/Button'
import { KenyaMap } from '../../components/KenyaMap'
import { allCounties, countyPath } from '../../data/counties'
import { NAIROBI } from '../../data/kenya'
import { scrollToElement } from '../../lib/scroll'

const alphabetical = [...allCounties].sort((a, b) => a.display.localeCompare(b.display))

export function CountiesMap() {
  const navigate = useNavigate()
  const [, setSearchParams] = useSearchParams()
  const [hovered, setHovered] = useState<number | null>(null)
  const [picked, setPicked] = useState(NAIROBI)
  const county = allCounties[hovered ?? picked]

  const volunteer = () => {
    const form = document.getElementById('volunteer')
    if (form) {
      setSearchParams({ county: county.name }, { replace: true, preventScrollReset: true })
      scrollToElement(form, -64)
    } else {
      navigate(`/join?county=${encodeURIComponent(county.name)}`)
    }
  }

  return (
    <section className="py-16 sm:py-24" aria-labelledby="counties-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-5">
          <h2 id="counties-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            47 counties. A plan for each.
          </h2>

          <div className="mt-8 rounded-lg bg-paper-dark p-5 sm:p-6">
            <label htmlFor="county-picker" className="block text-sm font-semibold">
              Your county
            </label>
            <div className="relative mt-1.5">
              <select
                id="county-picker"
                value={picked}
                onChange={(e) => setPicked(Number(e.target.value))}
                className="h-12 w-full appearance-none rounded-md border border-ink/30 bg-white pr-10 pl-3.5 text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/25"
              >
                {alphabetical.map((c) => (
                  <option key={c.slug} value={c.index}>
                    {c.display}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink/50" />
            </div>

            <div className="mt-5 border-t border-ink/15 pt-5">
              <p className="text-sm text-muted">{county.region}</p>
              <p className="font-display text-2xl font-semibold">{county.display}</p>
              <p className="mt-1 min-h-12 text-ink/75">{county.tagline}</p>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Button to={countyPath(county)} icon={<ArrowRight className="size-4" />} wrapperClassName="flex-1">
                See the plan
              </Button>
              <Button onClick={volunteer} variant="ghost-dark">
                Volunteer here
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <KenyaMap active={county.index} onHover={setHovered} onSelect={setPicked} className="mx-auto max-w-[34rem]" />
          <Link to="/counties" className="mx-auto mt-2 flex w-fit items-center gap-1.5 font-semibold text-brand underline-offset-4 hover:underline">
            All 47 county plans
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
