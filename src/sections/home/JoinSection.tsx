import { motion } from 'motion/react'
import { Megaphone, Users, Vote } from 'lucide-react'
import { Eyebrow } from '../../components/Eyebrow'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { VolunteerForm } from '../../components/VolunteerForm'
import { easeOutExpo, inView } from '../../lib/motion'

const reasons = [
  { icon: Vote, title: 'Register and mobilise', body: 'Help friends and neighbours get registered and get to the polls.' },
  { icon: Megaphone, title: 'Spread the word', body: 'Organise online and in your community around the issues that matter.' },
  { icon: Users, title: 'Build the movement', body: 'Recruit and train volunteers in your county, constituency and ward.' },
]

export function JoinSection({ id }: { id?: string }) {
  return (
    <section id={id} className="grain relative overflow-hidden bg-forest-900 py-24 text-white sm:py-36">
      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 size-[40rem] rounded-full bg-brand/30 blur-[150px]" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5 lg:pt-6">
          <Reveal>
            <Eyebrow tone="light">Get involved</Eyebrow>
          </Reveal>
          <h2 className="font-display mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl">
            <SplitText text="Be part of the" /> <SplitText text="change." delay={0.15} wordClassName="text-leaf" />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Your voice and action can help Reset, Restore, and Rebuild our nation. Join thousands of Kenyans already
              working for positive change.
            </p>
          </Reveal>

          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
            className="mt-12 space-y-6"
          >
            {reasons.map(({ icon: Icon, title, body }) => (
              <motion.li
                key={title}
                variants={{
                  hidden: { opacity: 0, x: -24 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easeOutExpo } },
                }}
                className="flex gap-5"
              >
                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-leaf">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-semibold">{title}</span>
                  <span className="mt-1 block text-white/60">{body}</span>
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>

        <Reveal delay={0.15} className="lg:col-span-7">
          <VolunteerForm />
        </Reveal>
      </div>
    </section>
  )
}
