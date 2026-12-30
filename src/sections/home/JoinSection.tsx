import { Check } from 'lucide-react'
import { VolunteerForm } from '../../components/VolunteerForm'

const reasons = ['Register and mobilise voters', 'Spread the word', 'Build the team in your ward']

export function JoinSection({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-forest-900 py-16 text-white sm:py-24" aria-labelledby="join-heading">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <h2 id="join-heading" className="font-display text-5xl leading-none font-bold sm:text-6xl">
            Be part of the change.
          </h2>
          <ul className="mt-8 space-y-4">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-3 text-xl">
                <Check className="size-6 shrink-0 text-leaf" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-7">
          <VolunteerForm />
        </div>
      </div>
    </section>
  )
}
