import { CTASection } from '../components/CTASection'
import { Eyebrow } from '../components/Eyebrow'
import { PageHeader } from '../components/PageHeader'
import { images, timeline } from '../data/site'

const bio = [
  'David Kenani Maraga was born 12 January 1951 in Nyamira County, Kenya. He was the 14th Chief Justice and President of the Supreme Court of Kenya from October 2016 until his retirement in January 2021.',
  'He achieved his Bachelor of Laws degree from the University of Nairobi; holds a post-graduate diploma awarded by the Kenya School of Law; and obtained a Master of Laws from the University of Nairobi.',
  'David Maraga is celebrated for a trailblazing judicial career marked by landmark achievements in integrity, reform, and constitutionalism. He is famously known for annulling the 2017 presidential election, the first such ruling in Africa, demonstrating unmatched judicial courage and independence. He reinforced constitutional accountability by advising the President to dissolve Parliament over its failure to meet the gender rule, setting a powerful precedent for legal fidelity.',
  'Under his leadership, the judiciary introduced major reforms, including digital case e-filing, the Judiciary Committee on Elections, and clearing significant case backlogs. He personally authored over 1,250 Court of Appeal judgments. He strengthened access to justice through mobile courts in remote areas and pushed for internal anti-corruption systems to increase transparency and accountability.',
  'Post-retirement, Maraga has remained active in civic life, mentoring youth, promoting ethical leadership, and speaking on democracy and governance. His unwavering commitment to the rule of law, personal integrity, and empathetic leadership has cemented his legacy as one of Kenya’s most principled and effective judicial reformers.',
]

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="About David Maraga"
        title="A man of integrity for a time that demands character."
        intro="The 14th Chief Justice and President of the Supreme Court of Kenya, and one of the country’s most principled and effective judicial reformers."
      />

      <section className="py-14 sm:py-20" aria-labelledby="bio-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <figure className="lg:sticky lg:top-24">
              <img src={images.portrait} alt="Chief Justice David Maraga" className="aspect-[4/5] w-full rounded-lg object-cover object-[60%_20%]" />
              <figcaption className="mt-5 border-l-4 border-sun pl-5">
                <blockquote className="font-display text-xl leading-snug font-medium">
                  “The greatness of any nation lies in its fidelity to the constitution and adherence to the rule of law
                  and above all respect to God.”
                </blockquote>
                <p className="mt-2 text-sm text-muted">Supreme Court ruling, 2017</p>
              </figcaption>
            </figure>
          </div>

          <div className="lg:col-span-7">
            <Eyebrow>Biography</Eyebrow>
            <h2 id="bio-heading" className="font-display mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
              A career in integrity and reform.
            </h2>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink/85">
              {bio.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-dark py-14 sm:py-20" aria-labelledby="timeline-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-4">
            <Eyebrow>The journey</Eyebrow>
            <h2 id="timeline-heading" className="font-display mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
              From Nyamira to the nation.
            </h2>
          </div>
          <ol className="border-l-2 border-brand/30 lg:col-span-8">
            {timeline.map((item) => (
              <li key={item.title} className="relative pb-9 pl-7 last:pb-0">
                <span aria-hidden className="absolute top-1.5 -left-[7px] size-3 rounded-full bg-brand ring-4 ring-paper-dark" />
                <p className="font-display text-lg font-semibold text-brand">{item.year}</p>
                <h3 className="mt-0.5 text-xl font-semibold">{item.title}</h3>
                <p className="mt-1.5 max-w-2xl leading-relaxed text-ink/80">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <figure className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>A leader embraced by all Kenyan generations</Eyebrow>
          <blockquote className="font-display mt-4 text-2xl leading-snug font-medium sm:text-3xl">
            “Maraga is the only leader who has ever stood for truth … We trust him because he has no blood on his hands.”
          </blockquote>
          <figcaption className="mt-4 text-muted">Linda Atieno, 22-year-old student at Rongo University, 2025</figcaption>
        </figure>
      </section>
      <CTASection />
    </>
  )
}
