import { motion, useMotionValue, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef } from 'react'
import { CTASection } from '../components/CTASection'
import { Eyebrow } from '../components/Eyebrow'
import { PageHeader } from '../components/PageHeader'
import { Reveal } from '../components/Reveal'
import { ScrollQuote } from '../components/ScrollQuote'
import { SplitText } from '../components/SplitText'
import { images, timeline } from '../data/site'
import { easeOutExpo, inView } from '../lib/motion'
import { trackSpotlight } from '../lib/spotlight'

export function About() {
  return (
    <>
      <PageHeader
        eyebrow="About David Maraga"
        title="A man of integrity for a time that"
        accent="demands character."
        intro="The 14th Chief Justice and President of the Supreme Court of Kenya — and one of the country’s most principled and effective judicial reformers."
      />
      <Bio />
      <Timeline />
      <section className="grain relative overflow-hidden bg-forest-950 px-4 py-32 text-white sm:px-6 sm:py-44">
        <p className="mx-auto mb-10 max-w-5xl text-xs font-semibold tracking-[0.14em] text-leaf uppercase">
          A leader embraced by all Kenyan generations
        </p>
        <ScrollQuote
          quote="“Maraga is the only leader who has ever stood for truth … We trust him because he has no blood on his hands.”"
          cite="Linda Atieno, 22-year-old student at Rongo University, 2025"
          highlight={['truth', 'trust']}
        />
      </section>
      <CTASection />
    </>
  )
}

function Bio() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%'])

  return (
    <section className="bg-paper py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-20 lg:px-8">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <motion.div
              ref={ref}
              initial={{ clipPath: 'inset(0 0 100% 0 round 999px 999px 32px 32px)' }}
              whileInView={{ clipPath: 'inset(0 0 0% 0 round 999px 999px 32px 32px)' }}
              viewport={inView}
              transition={{ duration: 1.4, ease: easeOutExpo }}
              className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[2rem]"
            >
              <motion.img
                src={images.portrait}
                alt="Chief Justice David Maraga"
                style={{ y }}
                className="absolute inset-[-10%_0] h-[120%] w-full object-cover object-[60%_30%]"
              />
            </motion.div>
            <Reveal delay={0.2} className="mt-6 rounded-2xl border border-ink/10 bg-white p-6">
              <p className="font-display text-lg leading-snug">
                “The greatness of any nation lies in its fidelity to the constitution and adherence to the rule of law
                and above all respect to God.”
              </p>
              <p className="mt-3 text-sm text-muted">— Supreme Court ruling, 2017</p>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow>Biography</Eyebrow>
          </Reveal>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] font-semibold sm:text-5xl">
            <SplitText text="A trailblazing career in" /> <SplitText text="integrity and reform." delay={0.15} wordClassName="text-brand" />
          </h2>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-ink/75">
            {[
              'David Kenani Maraga was born 12 January 1951 in Nyamira County, Kenya. He was the 14th Chief Justice and President of the Supreme Court of Kenya from October 2016 until his retirement in January 2021.',
              'He achieved his Bachelor of Laws degree from the University of Nairobi; holds a post-graduate diploma awarded by the Kenya School of Law; and obtained a Master of Laws from the University of Nairobi.',
              'David Maraga is celebrated for a trailblazing judicial career marked by landmark achievements in integrity, reform, and constitutionalism. He is famously known for annulling the 2017 presidential election — the first such ruling in Africa — demonstrating unmatched judicial courage and independence. He reinforced constitutional accountability by advising the President to dissolve Parliament over its failure to meet the gender rule, setting a powerful precedent for legal fidelity.',
              'Under his leadership, the judiciary introduced major reforms, including digital case e-filing, the Judiciary Committee on Elections, and clearing significant case backlogs. He personally authored over 1,250 Court of Appeal judgments. He strengthened access to justice through mobile courts in remote areas and pushed for internal anti-corruption systems to increase transparency and accountability.',
              'Post-retirement, Maraga has remained active in civic life, mentoring youth, promoting ethical leadership, and speaking on democracy and governance. His unwavering commitment to the rule of law, personal integrity, and empathetic leadership has cemented his legacy as one of Kenya’s most principled and effective judicial reformers.',
            ].map((p, i) => (
              <Reveal key={i} delay={0.05}>
                <p className={i === 0 ? 'first-letter:font-display first-letter:float-left first-letter:mr-3 first-letter:text-7xl first-letter:leading-[0.85] first-letter:text-sun' : ''}>
                  {p}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Pinned for as long as it takes to scroll the track sideways: vertical scrolling
 * drives the cards horizontally, with a progress rule along the bottom.
 */
function Timeline() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const distance = useMotionValue(0)
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform([scrollYProgress, distance], ([p, d]: number[]) => -p * d)

  // Section height = horizontal travel + one screen, so the pin lasts exactly as long as the track.
  useEffect(() => {
    const measure = () => {
      if (!track.current || !section.current) return
      const d = Math.max(0, track.current.scrollWidth - window.innerWidth)
      distance.set(d)
      section.current.style.height = `calc(100svh + ${d}px)`
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [distance])

  return (
    <section ref={section} className="relative bg-paper-dark">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <motion.div
          ref={track}
          style={{ x }}
          className="flex w-max items-stretch gap-5 px-4 sm:gap-6 sm:px-6 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]"
        >
          <div className="flex w-[82vw] shrink-0 flex-col justify-center pr-6 sm:w-[30rem]">
            <Eyebrow>The journey</Eyebrow>
            <h2 className="font-display mt-6 text-5xl leading-[1.02] font-semibold sm:text-7xl">
              <SplitText text="From Nyamira to" /> <SplitText text="the nation." delay={0.15} wordClassName="text-brand" />
            </h2>
            <p className="mt-6 flex items-center gap-3 text-sm font-semibold text-muted">
              Keep scrolling
              <motion.span animate={{ x: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
                →
              </motion.span>
            </p>
          </div>

          {timeline.map((item, i) => (
            <motion.article
              key={item.title}
              onMouseMove={trackSpotlight}
              initial={{ opacity: 0, y: 60, rotate: 3 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.9, ease: easeOutExpo }}
              className={`spotlight flex h-[min(62svh,30rem)] w-[78vw] shrink-0 flex-col rounded-[2rem] p-8 sm:w-[24rem] ${
                i === timeline.length - 1 ? 'bg-forest-950 text-white [--spot:rgb(123_215_150/0.15)]' : 'bg-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="size-3 rounded-full bg-sun" />
                <span className={`h-px flex-1 ${i === timeline.length - 1 ? 'bg-white/20' : 'bg-ink/10'}`} />
                <span className={`text-xs font-semibold tabular-nums ${i === timeline.length - 1 ? 'text-white/50' : 'text-muted'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <span
                className={`font-display mt-auto text-7xl leading-none font-semibold sm:text-8xl ${
                  i === timeline.length - 1 ? 'text-leaf' : 'text-brand'
                }`}
              >
                {item.year}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              <p className={`mt-2 ${i === timeline.length - 1 ? 'text-white/70' : 'text-muted'}`}>{item.body}</p>
            </motion.article>
          ))}
        </motion.div>

        <div className="absolute inset-x-4 bottom-8 mx-auto h-px max-w-7xl bg-ink/10 sm:inset-x-6 lg:inset-x-8">
          <motion.div style={{ scaleX: scrollYProgress }} className="h-full origin-left bg-gradient-to-r from-brand to-sun" />
        </div>
      </div>
    </section>
  )
}
