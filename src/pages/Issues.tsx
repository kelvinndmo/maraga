import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { DraftNote } from '../components/DraftNote'
import { PageHeader } from '../components/PageHeader'
import { issueNumber, issues, type Issue } from '../data/issues'
import { press, pressUrl } from '../data/press'
import { pillars } from '../data/site'
import { useHashScroll } from '../lib/hash'
import { easeOutExpo } from '../lib/motion'
import { scrollToElement, scrollToY } from '../lib/scroll'

export function Issues() {
  // Issue cards carry their own top padding, so line the section up with the top of the screen.
  useHashScroll({ offset: 0 })
  return (
    <>
      <PageHeader
        eyebrow="The problems and the plan"
        title="Kenya is hurting."
        accent="Here’s how we fix it."
        intro="Ten problems Kenyans live with every day, in the campaign’s own words, and what a Maraga government will do about each one. Scroll through each problem to reveal its fix."
      >
        <motion.ol
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.04, delayChildren: 0.7 } } }}
          className="mt-12 flex flex-wrap gap-2"
        >
          {issues.map((issue, i) => (
            <motion.li
              key={issue.id}
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOutExpo } } }}
            >
              <a
                href={`#${issue.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  const el = document.getElementById(issue.id)
                  if (el) scrollToElement(el, 0)
                }}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-white/80 transition-colors hover:border-leaf hover:text-white"
              >
                <span className="font-display text-xs text-sun tabular-nums">{issueNumber(i)}</span>
                {issue.category}
              </a>
            </motion.li>
          ))}
        </motion.ol>
      </PageHeader>

      <div className="bg-paper">
        {issues.map((issue, i) => (
          <IssuePanel key={issue.id} issue={issue} index={i} />
        ))}
        <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <DraftNote>
            Problems, quotes and figures come from the campaign’s statements. The fixes and commitments are draft copy
            for the campaign to review.
          </DraftNote>
        </div>
      </div>
      <CTASection />
    </>
  )
}

const ORIGIN = 'at 92% 85%'

/**
 * One issue, pinned while you scroll past it. It opens on the problem; a green
 * circle then grows from the corner button until the fix covers the card.
 */
function IssuePanel({ issue, index }: { issue: Issue; index: number }) {
  const ref = useRef<HTMLElement>(null)
  const cardRef = useRef<HTMLDivElement>(null)
  const cardInView = useInView(cardRef, { amount: 0.6 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const reveal = useTransform(scrollYProgress, [0.18, 0.72], [0, 1])
  const clipPath = useTransform(reveal, (v) => `circle(${(v * 160).toFixed(2)}% ${ORIGIN})`)
  const problemScale = useTransform(reveal, [0, 1], [1, 0.92])
  const [fixed, setFixed] = useState(false)
  useMotionValueEvent(reveal, 'change', (v) => setFixed(v > 0.5))

  const pillar = pillars.find((p) => p.id === issue.pillar)!
  const PillarIcon = pillar.icon
  const Icon = issue.icon
  const sources = issue.statements
    .map((slug) => press.find((p) => p.slug === slug))
    .filter((p) => p !== undefined)
    .slice(0, 2)

  const showFix = () => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    scrollToY(top + (el.offsetHeight - window.innerHeight) * 0.8, 1.6)
  }

  return (
    <section ref={ref} id={issue.id} className="relative h-[175vh]" aria-labelledby={`${issue.id}-problem`}>
      <div className="sticky top-0 flex h-[100svh] items-stretch px-3 pt-20 pb-3 sm:px-6 sm:pt-24 sm:pb-6">
        <div ref={cardRef} className="relative mx-auto w-full max-w-7xl overflow-clip rounded-[2rem] bg-ink sm:rounded-[2.5rem]">
          {/* The problem */}
          <motion.div
            style={{ scale: problemScale }}
            className="grain absolute inset-0 flex flex-col p-6 text-white sm:p-10 lg:p-14"
            aria-hidden={fixed}
          >
            <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 size-[34rem] rounded-full bg-sun/25 blur-[130px]" />
            <Icon aria-hidden className="pointer-events-none absolute right-[-4%] bottom-[-6%] size-[22rem] text-white/[0.035] sm:size-[34rem]" strokeWidth={1} />

            <div className="relative flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-white/50 uppercase">
                <span className="font-display text-sm tracking-normal text-sun tabular-nums">{issueNumber(index)}</span> / 10 ·{' '}
                {issue.category}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-sun px-3 py-1 text-xs font-semibold tracking-[0.12em] text-white uppercase">The problem</span>
            </div>

            <div className="relative mt-auto max-w-4xl">
              <h2 id={`${issue.id}-problem`} className="font-display text-[clamp(2.2rem,6.4vw,5.75rem)] leading-[0.98] font-semibold">
                {issue.problem}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{issue.problemBody}</p>
            </div>

            <div className="relative mt-8 grid gap-6 border-t border-white/10 pt-6 sm:mt-10 sm:grid-cols-2 sm:pt-8 lg:mr-40">
              {issue.figure && (
                <div>
                  <p className="font-display text-5xl leading-none font-semibold text-sun sm:text-7xl">{issue.figure.value}</p>
                  <p className="mt-2 max-w-xs text-sm text-white/60">{issue.figure.label}</p>
                </div>
              )}
              <blockquote className={issue.figure ? 'hidden sm:block' : 'sm:col-span-2'}>
                <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">“{issue.quote.text}”</p>
                <footer className="mt-2 text-xs text-white/40">— David Maraga, {issue.quote.source}</footer>
              </blockquote>
            </div>
          </motion.div>

          {/* The fix */}
          <motion.div
            style={{ clipPath }}
            className="absolute inset-0 flex flex-col bg-gradient-to-br from-leaf via-leaf to-brand-bright p-6 text-forest-950 sm:p-10 lg:p-14"
            aria-hidden={!fixed}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-forest-950/60 uppercase">
                <span className="font-display text-sm tracking-normal tabular-nums">{issueNumber(index)}</span> / 10 · {issue.category}
              </span>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-forest-950 px-3 py-1 text-xs font-semibold tracking-[0.12em] text-leaf uppercase">The fix</span>
            </div>

            <div className="mt-auto">
              <p className="text-sm font-medium text-forest-950/60 line-through decoration-sun decoration-2">{issue.problem}</p>
              <h3 className="font-display mt-2 max-w-4xl text-[clamp(2.2rem,6.4vw,5.75rem)] leading-[0.98] font-semibold">{issue.fix}</h3>
            </div>

            <ol className="mt-6 grid gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
              {issue.commitments.map((c, i) => (
                <li key={c} className="flex gap-3 rounded-2xl bg-white/45 p-4 backdrop-blur-sm sm:flex-col sm:p-5">
                  <span className="font-display text-sm font-semibold text-brand">0{i + 1}</span>
                  <span className="text-sm leading-snug font-medium sm:text-base">{c}</span>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-8 lg:mr-40">
              <Link
                to={`/pillars#${pillar.id}`}
                tabIndex={fixed ? 0 : -1}
                className="inline-flex items-center gap-2 rounded-full bg-forest-950 px-3.5 py-2 text-xs font-semibold text-leaf transition-colors hover:bg-forest-800"
              >
                <PillarIcon className="size-3.5" />
                Pillar {pillar.number} · {pillar.short}
              </Link>
              <span className="hidden text-xs text-forest-950/60 sm:inline">From the statements:</span>
              {sources.map((s) => (
                <a
                  key={s.slug}
                  href={pressUrl(s.slug)}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={fixed ? 0 : -1}
                  className="hidden items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline sm:inline-flex"
                >
                  {s.title}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* The circle grows out of this button */}
          <motion.button
            type="button"
            onClick={showFix}
            initial={{ scale: 0 }}
            animate={{ scale: cardInView && !fixed ? 1 : 0 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className={`absolute right-[8%] bottom-[15%] flex size-20 translate-x-1/2 translate-y-1/2 flex-col items-center justify-center rounded-full bg-leaf text-xs font-semibold text-forest-950 shadow-[0_0_60px_rgba(123,215,150,0.45)] sm:size-24 ${fixed ? 'pointer-events-none' : ''}`}
            aria-label={`Show the fix for: ${issue.problem}`}
            data-cursor="Fix it"
          >
            <span className="absolute inset-0 animate-ping rounded-full bg-leaf/40 motion-reduce:animate-none" />
            <span className="relative">Fix it</span>
            <ArrowDown className="relative mt-0.5 size-4" />
          </motion.button>
        </div>
      </div>
    </section>
  )
}
