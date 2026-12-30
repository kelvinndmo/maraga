import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { images } from '../../data/site'

const facts = [
  { value: '14th', label: 'Chief Justice of Kenya' },
  { value: '2017', label: 'Annulled a presidential election, a first in Africa' },
  { value: '1,250+', label: 'Court of Appeal judgments written' },
]

/** Who the candidate is, in three numbers. */
export function Record() {
  return (
    <section className="py-16 sm:py-24" aria-labelledby="record-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <img
          src={images.speaking}
          alt="David Maraga addressing a gathering"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-lg object-cover"
        />
        <div>
          <h2 id="record-heading" className="font-display text-4xl leading-[1.05] font-semibold sm:text-5xl">
            Integrity, proven where it mattered most.
          </h2>
          <dl className="mt-8 border-t border-ink/15">
            {facts.map((f) => (
              <div key={f.label} className="flex items-baseline gap-6 border-b border-ink/15 py-4">
                <dd className="font-display w-36 shrink-0 text-4xl font-semibold text-brand tabular-nums sm:w-44 sm:text-5xl">{f.value}</dd>
                <dt className="text-lg leading-snug text-ink/80">{f.label}</dt>
              </div>
            ))}
          </dl>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-lg font-semibold text-brand underline-offset-4 hover:underline">
            His story
            <ArrowRight className="size-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
