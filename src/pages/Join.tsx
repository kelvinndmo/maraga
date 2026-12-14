import { ArrowUpRight, Heart, MapPin, Phone } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { VolunteerForm } from '../components/VolunteerForm'
import { links } from '../data/site'

export function Join() {
  return (
    <>
      <PageHeader
        eyebrow="Join the movement"
        title="Your voice. Your vote."
        accent="Your Kenya."
        intro="Be part of the change Kenya needs. Fill out the form to join thousands of Kenyans working to bring positive change to our country."
      />
      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-8">
            <VolunteerForm />
          </Reveal>
          <div className="space-y-5 lg:col-span-4">
            <Reveal delay={0.1}>
              <a
                href={links.donate}
                target="_blank"
                rel="noreferrer"
                className="group grain relative block overflow-hidden rounded-[2rem] bg-sun p-8 text-white"
              >
                <Heart className="size-8 fill-white/20" />
                <h2 className="font-display mt-6 text-3xl font-semibold">Fuel the campaign</h2>
                <p className="mt-3 text-white/85">
                  Every shilling helps us reach more Kenyans in every county.
                </p>
                <span className="mt-8 inline-flex items-center gap-2 font-semibold">
                  Donate now
                  <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
                </span>
              </a>
            </Reveal>
            <Reveal delay={0.2} className="rounded-[2rem] border border-ink/10 bg-white p-8">
              <h2 className="font-display text-2xl font-semibold">Campaign headquarters</h2>
              <ul className="mt-6 space-y-4 text-ink/80">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-brand" />
                  {links.address}
                </li>
                <li>
                  <a href={`tel:${links.phone}`} className="flex gap-3 hover:text-brand">
                    <Phone className="mt-0.5 size-5 shrink-0 text-brand" />
                    {links.phoneLabel}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
