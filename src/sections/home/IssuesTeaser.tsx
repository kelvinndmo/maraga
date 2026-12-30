import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../../components/Button'
import { Eyebrow } from '../../components/Eyebrow'
import { Reveal } from '../../components/Reveal'
import { SplitText } from '../../components/SplitText'
import { issueNumber, issues, type Issue } from '../../data/issues'

export function IssuesTeaser() {
  return (
    <section className="bg-paper py-24 sm:py-36" aria-labelledby="issues-teaser-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <Eyebrow>What’s broken, and how we fix it</Eyebrow>
            </Reveal>
            <h2 id="issues-teaser-heading" className="font-display mt-6 text-4xl leading-[1.02] font-semibold sm:text-6xl lg:text-7xl">
              <SplitText text="Ten problems." className="block" />
              <SplitText text="Ten fixes." delay={0.15} className="block" wordClassName="text-brand" />
            </h2>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-xl text-lg text-muted">
                Keep scrolling: each problem Kenyans live with today is crossed out and replaced by the plan to fix it.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <Button to="/issues" variant="ghost-dark" icon={<ArrowRight className="size-4" />}>
              See every fix
            </Button>
          </Reveal>
        </div>

        <ol className="mt-14 border-t border-ink/10 sm:mt-20">
          {issues.map((issue, i) => (
            <FlipRow key={issue.id} issue={issue} index={i} />
          ))}
        </ol>
      </div>
    </section>
  )
}

/** Scroll-linked: the problem is struck through, then rolls away to reveal the fix. */
function FlipRow({ issue, index }: { issue: Issue; index: number }) {
  const ref = useRef<HTMLLIElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'start 0.4'] })
  const strikeSize = useTransform(scrollYProgress, [0.05, 0.5], ['0% 0.07em', '100% 0.07em'])
  const problemY = useTransform(scrollYProgress, [0.55, 0.95], ['0%', '-110%'])
  const fixY = useTransform(scrollYProgress, [0.55, 0.95], ['110%', '0%'])
  const Icon = issue.icon

  return (
    <li ref={ref} className="border-b border-ink/10">
      <Link
        to={`/issues#${issue.id}`}
        className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-6 transition-colors sm:grid-cols-[4rem_1fr_14rem_auto] sm:gap-6 sm:py-8"
      >
        <span className="font-display text-sm font-semibold text-sun tabular-nums sm:text-base">{issueNumber(index)}</span>

        {/* Both lines share one grid cell, so the row is as tall as the longer one */}
        <span className="font-display grid overflow-hidden text-[clamp(1.4rem,3.6vw,2.75rem)] leading-[1.1] font-semibold">
          <motion.span style={reduce ? { opacity: 0 } : { y: problemY }} className="[grid-area:1/1] text-ink/40">
            {/* A background "strike" on inline text runs across each wrapped line in turn */}
            <motion.span
              style={{ backgroundSize: strikeSize }}
              className="bg-[linear-gradient(var(--color-sun),var(--color-sun))] bg-no-repeat [background-position:0_58%]"
            >
              {issue.problem}
            </motion.span>
          </motion.span>
          <motion.span style={reduce ? undefined : { y: fixY }} className="[grid-area:1/1] text-ink transition-colors group-hover:text-brand">
            {issue.fix}
          </motion.span>
        </span>

        <span className="hidden items-center gap-3 text-sm text-muted sm:flex">
          <span className="flex size-9 items-center justify-center rounded-xl bg-ink/5 text-brand transition-colors group-hover:bg-forest-950 group-hover:text-leaf">
            <Icon className="size-4" />
          </span>
          {issue.category}
        </span>
        <ArrowUpRight className="size-5 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
      </Link>
    </li>
  )
}
