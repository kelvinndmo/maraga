import { ArrowUpRight } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { VolunteerForm } from '../components/VolunteerForm'
import { links } from '../data/site'

export function Join() {
  return (
    <>
      <PageHeader
        eyebrow="Join the movement"
        title="Your voice. Your vote. Your Kenya."
        intro="Be part of the change Kenya needs. Fill out the form to join thousands of Kenyans working to bring positive change to our country."
      />
      <section className="bg-paper-dark py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="rounded-lg border border-ink/15">
              <VolunteerForm />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-lg bg-forest-950 p-6 text-white sm:p-8">
              <h2 className="font-display text-2xl font-semibold">Fund the campaign</h2>
              <p className="mt-2 text-white/75">Every shilling helps us reach more Kenyans in every county.</p>
              <a
                href={links.donate}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-md bg-sun px-5 py-3 font-semibold text-white transition-colors hover:bg-sun-soft"
              >
                Donate
                <ArrowUpRight className="size-4" />
              </a>
            </div>
            <div className="rounded-lg border border-ink/15 bg-white p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold">Campaign headquarters</h2>
              <address className="mt-3 space-y-2 text-ink/85 not-italic">
                <p>{links.address}</p>
                <p>
                  <a href={`tel:${links.phone}`} className="underline underline-offset-4 hover:text-brand">
                    {links.phoneLabel}
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
