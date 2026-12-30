import { ArrowRight } from 'lucide-react'
import { links } from '../data/site'
import { Button } from './Button'

/** Closing call to action used at the foot of inner pages. */
export function CTASection() {
  return (
    <section className="bg-forest-900 py-16 text-white sm:py-20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl leading-tight font-semibold sm:text-4xl">Kenya’s future is yours to write.</h2>
          <p className="mt-3 text-lg text-white/75">
            Whether you volunteer your time or contribute financially, every effort makes a difference.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/join" variant="light" icon={<ArrowRight className="size-4" />}>
            Volunteer
          </Button>
          <Button href={links.donate} variant="sun">
            Donate
          </Button>
        </div>
      </div>
    </section>
  )
}
