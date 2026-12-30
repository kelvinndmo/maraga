import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button'
import { FlagRule } from '../../components/FlagRule'
import { images, links } from '../../data/site'

const ELECTION_DAY = Date.UTC(2027, 7, 10)
const daysToGo = Math.max(0, Math.ceil((ELECTION_DAY - Date.now()) / 86_400_000))

const actions = [
  { to: '/issues', title: 'Read the plan' },
  { to: '/counties', title: 'Find your county' },
  { to: '/join', title: 'Volunteer' },
]

export function Hero() {
  return (
    <>
      <section className="bg-forest-950 pt-16 text-white">
        <div className="lg:grid lg:min-h-[min(46rem,calc(100svh-9rem))] lg:grid-cols-[minmax(0,1fr)_44%]">
          {/* Left edge lines up with the page container; the photo runs to the edge of the screen. */}
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:py-20 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <p className="text-sm font-semibold tracking-[0.08em] text-leaf uppercase">David Maraga for President</p>
            <h1 className="font-display mt-5 text-[clamp(3.5rem,8.2vw,8.5rem)] leading-[0.92] font-bold">
              {['Reset', 'Restore', 'Rebuild'].map((word) => (
                <span key={word} className="block">
                  {word}
                  <span className="text-sun">.</span>
                </span>
              ))}
            </h1>
            <p className="mt-7 max-w-md text-xl leading-snug text-white/80">
              The Chief Justice who put the Constitution first is running to lead Kenya.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/join" variant="light" className="px-7 py-4 text-base" icon={<ArrowRight className="size-4" />}>
                Join the movement
              </Button>
              <Button href={links.donate} variant="sun" className="px-7 py-4 text-base">
                Donate
              </Button>
            </div>
            {daysToGo > 0 && (
              <p className="mt-10 flex items-baseline gap-3 border-t border-white/20 pt-5 text-white/70">
                <span className="font-display text-3xl font-semibold text-white tabular-nums">{daysToGo}</span>
                days to election day, 10 August 2027
              </p>
            )}
          </div>

          <figure className="relative max-lg:aspect-[4/5] lg:min-h-full">
            <img
              src={images.portrait}
              alt="David Maraga"
              fetchPriority="high"
              className="absolute inset-0 size-full bg-forest-800 object-cover object-[50%_12%]"
            />
            <figcaption className="absolute bottom-0 left-0 bg-white px-4 py-3 text-ink">
              <span className="block font-semibold">David Maraga</span>
              <span className="block text-sm text-muted">14th Chief Justice of Kenya</span>
            </figcaption>
          </figure>
        </div>
        <FlagRule />
      </section>

      <nav aria-label="Get started" className="border-b border-ink/10 bg-white">
        <ul className="mx-auto grid max-w-7xl divide-y divide-ink/10 px-4 sm:px-6 md:grid-cols-3 md:divide-x md:divide-y-0 lg:px-8">
          {actions.map((a) => (
            <li key={a.to}>
              <Link
                to={a.to}
                className="group flex items-center justify-between gap-4 py-6 text-xl font-semibold hover:text-brand md:px-8 md:py-8 md:text-2xl"
              >
                {a.title}
                <ArrowRight className="size-6 text-brand transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
