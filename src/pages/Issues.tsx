import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CTASection } from '../components/CTASection'
import { DraftNote } from '../components/DraftNote'
import { PageHeader } from '../components/PageHeader'
import { issueNumber, issues, type Issue } from '../data/issues'
import { press, pressUrl } from '../data/press'
import { pillars } from '../data/site'
import { useHashScroll } from '../lib/hash'

export function Issues() {
  useHashScroll()
  return (
    <>
      <PageHeader
        eyebrow="The issues"
        title="What is broken, and how we will fix it."
        intro="Ten problems Kenyans live with every day, in the campaign’s own words, and what a Maraga government will do about each one."
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Issues on this page" className="border-b border-ink/15 py-6">
          <ol className="flex flex-wrap gap-x-6 gap-y-2">
            {issues.map((issue, i) => (
              <li key={issue.id}>
                <a href={`#${issue.id}`} className="text-[0.95rem] font-medium text-ink/75 underline-offset-4 hover:text-brand hover:underline">
                  <span className="text-muted tabular-nums">{issueNumber(i)}</span> {issue.category}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {issues.map((issue, i) => (
          <IssueSection key={issue.id} issue={issue} index={i} />
        ))}

        <DraftNote className="my-10">
          Problems, quotes and figures come from the campaign’s statements. The fixes and commitments are draft copy
          for the campaign to review.
        </DraftNote>
      </div>
      <CTASection />
    </>
  )
}

/** One issue: the problem and its evidence on the left, the plan on the right. */
function IssueSection({ issue, index }: { issue: Issue; index: number }) {
  const pillar = pillars.find((p) => p.id === issue.pillar)!
  const sources = issue.statements
    .map((slug) => press.find((p) => p.slug === slug))
    .filter((p) => p !== undefined)
    .slice(0, 3)

  return (
    <section id={issue.id} className="scroll-mt-20 border-b border-ink/15 py-14 sm:py-20" aria-labelledby={`${issue.id}-heading`}>
      <p className="text-sm font-semibold tracking-[0.08em] text-brand uppercase">
        <span className="tabular-nums">{issueNumber(index)}</span> · {issue.category}
      </p>

      <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-sm font-semibold text-sun">The problem</p>
          <h2 id={`${issue.id}-heading`} className="font-display mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
            {issue.problem}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">{issue.problemBody}</p>

          {issue.figure && (
            <p className="mt-6 flex items-baseline gap-4 border-y border-ink/15 py-5">
              <span className="font-display text-4xl font-semibold text-sun tabular-nums sm:text-5xl">{issue.figure.value}</span>
              <span className="text-ink/80">{issue.figure.label}</span>
            </p>
          )}

          <figure className="mt-6 border-l-4 border-ink/20 pl-5">
            <blockquote className="leading-relaxed text-ink/80">“{issue.quote.text}”</blockquote>
            <figcaption className="mt-2 text-sm text-muted">David Maraga, “{issue.quote.source}”</figcaption>
          </figure>
        </div>

        <div className="rounded-lg bg-paper-dark p-6 sm:p-8 lg:self-start">
          <p className="text-sm font-semibold text-brand">Our plan</p>
          <h3 className="font-display mt-2 text-3xl leading-tight font-semibold sm:text-4xl">{issue.fix}</h3>
          <ol className="mt-6 space-y-4">
            {issue.commitments.map((c, i) => (
              <li key={c} className="flex gap-4">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-lg leading-snug">{c}</span>
              </li>
            ))}
          </ol>

          <p className="mt-8 border-t border-ink/15 pt-5">
            <Link to={`/pillars#${pillar.id}`} className="inline-flex items-center gap-1.5 font-semibold text-brand underline-offset-4 hover:underline">
              Part of Pillar {pillar.number}: {pillar.short}
              <ArrowRight className="size-4" />
            </Link>
          </p>

          {sources.length > 0 && (
            <div className="mt-5">
              <p className="text-sm font-semibold text-muted">From the statements</p>
              <ul className="mt-2 space-y-1.5">
                {sources.map((s) => (
                  <li key={s.slug}>
                    <a href={pressUrl(s.slug)} target="_blank" rel="noreferrer" className="inline-flex items-start gap-1.5 text-[0.95rem] underline underline-offset-4 hover:text-brand">
                      {s.title}
                      <ArrowUpRight className="mt-1 size-3.5 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
