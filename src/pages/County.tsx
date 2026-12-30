import { motion } from 'motion/react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, MapPin, X } from 'lucide-react'
import type { CSSProperties } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Button } from '../components/Button'
import { DraftNote } from '../components/DraftNote'
import { Eyebrow } from '../components/Eyebrow'
import { KenyaMap } from '../components/KenyaMap'
import { MiniTemple } from '../components/MiniTemple'
import { Reveal } from '../components/Reveal'
import { SplitText } from '../components/SplitText'
import { allCounties, countyBySlug, countyPath, neighboursOf, type County as CountyData, type PillarId } from '../data/counties'
import { issues } from '../data/issues'
import { pad3 } from '../data/kenya'
import { pillars } from '../data/site'
import { useIntroDone } from '../lib/intro'
import { easeOutExpo, inView } from '../lib/motion'
import { trackSpotlight } from '../lib/spotlight'
import { NotFound } from './NotFound'

export function County() {
  const { slug } = useParams()
  const county = countyBySlug(slug)
  return county ? <CountyView county={county} /> : <NotFound />
}

const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!

function CountyView({ county }: { county: CountyData }) {
  const introDone = useIntroDone()
  const usedPillars = [...new Set(county.plan.map((p) => p.pillar))]
  const related = issues.filter((i) => usedPillars.includes(i.pillar)).slice(0, 5)
  const prev = allCounties[(county.index + allCounties.length - 1) % allCounties.length]
  const next = allCounties[(county.index + 1) % allCounties.length]
  const join = `/join?county=${encodeURIComponent(county.name)}`

  // Long names (Elgeyo–Marakwet) scale down so they always fit on one line.
  const len = county.display.length
  const titleSize = {
    '--fs': `min(${(160 / len).toFixed(1)}vw, 5.5rem)`,
    '--fs-lg': `min(${(88 / len).toFixed(1)}vw, 8.5rem)`,
  } as CSSProperties

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 18, filter: 'blur(6px)' },
    animate: introDone ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined,
    transition: { duration: 0.9, delay, ease: easeOutExpo },
  })

  return (
    <>
      {/* Hero */}
      <section className="grain relative overflow-hidden bg-forest-950 pt-32 pb-20 text-white sm:pt-40 sm:pb-28">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-[-10%] size-[42rem] rounded-full bg-sun/20 blur-[140px]" />
        <div aria-hidden className="pointer-events-none absolute bottom-[-30%] left-[-10%] size-[36rem] rounded-full bg-brand/30 blur-[120px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <motion.nav {...fade(0)} aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-white/50">
              <Link to="/counties" className="transition-colors hover:text-leaf">
                Counties
              </Link>
              <span aria-hidden>/</span>
              <span>{county.region}</span>
            </motion.nav>
            <motion.p {...fade(0.05)} className="font-display mt-8 text-lg font-semibold text-sun">
              County {pad3(county.code)} <span className="text-white/35">of 047</span>
            </motion.p>
            <h1
              style={titleSize}
              className="font-display mt-2 text-[length:var(--fs)] leading-[0.95] font-semibold whitespace-nowrap lg:text-[length:var(--fs-lg)]"
            >
              <SplitText text={county.display} immediate delay={0.1} />
            </h1>
            <motion.p {...fade(0.4)} className="mt-6 max-w-xl text-xl leading-snug text-white/75 sm:text-2xl">
              {county.tagline}
            </motion.p>
            <motion.dl {...fade(0.5)} className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
              {[
                ['Headquarters', county.hq],
                ['Region', county.region],
                ['Plan draws on', `${usedPillars.length} of 5 pillars`],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold tracking-[0.14em] text-white/40 uppercase">{k}</dt>
                  <dd className="mt-1 text-lg font-medium">{v}</dd>
                </div>
              ))}
            </motion.dl>
            <motion.div {...fade(0.6)} className="mt-10 flex flex-wrap gap-3">
              <Button to={join} variant="primary" icon={<ArrowRight className="size-4" />}>
                {`Volunteer in ${county.display}`}
              </Button>
              <Button to="/counties" variant="ghost" icon={<MapPin className="size-4" />}>
                All 47 counties
              </Button>
            </motion.div>
          </div>

          <motion.div {...fade(0.3)} className="lg:col-span-5">
            <div className="relative rounded-[2rem] bg-paper p-4 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-6">
              <KenyaMap active={county.index} focus={county.index} className="mx-auto max-w-[26rem]" />
              <p className="mt-2 text-center text-xs font-semibold tracking-[0.14em] text-muted uppercase">
                Where {county.display} sits
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Strengths */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <Eyebrow>The county today</Eyebrow>
          </Reveal>
          <h2 className="font-display mt-6 max-w-3xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
            <SplitText text="What powers" /> <SplitText text={`${county.display}.`} delay={0.12} wordClassName="text-brand" />
          </h2>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={inView}
            variants={{ show: { transition: { staggerChildren: 0.1 } } }}
            className="mt-12 grid gap-4 sm:grid-cols-3"
          >
            {county.strengths.map((s, i) => (
              <motion.li
                key={s}
                onMouseMove={trackSpotlight}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
                }}
                className="spotlight group flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-7 sm:min-h-[16rem] sm:p-8"
              >
                <span className="font-display text-sm font-semibold text-sun">0{i + 1}</span>
                <span className="font-display text-3xl leading-[1.05] font-semibold transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:-translate-y-1 sm:text-4xl">
                  {s}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* Challenges → plan */}
      <section className="grain relative overflow-hidden bg-forest-950 py-20 text-white sm:py-28">
        <div aria-hidden className="pointer-events-none absolute top-0 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display max-w-4xl text-4xl leading-[1.05] font-semibold sm:text-6xl">
            <SplitText text={`What holds ${county.display} back,`} className="block" />
            <SplitText text="and how we lift it up." delay={0.15} className="block" wordClassName="text-leaf" />
          </h2>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1fr_auto_1.25fr] lg:items-stretch">
            <Reveal className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7 sm:p-9">
              <p className="text-xs font-semibold tracking-[0.16em] text-sun uppercase">What needs fixing</p>
              <ol className="mt-6 space-y-5">
                {county.challenges.map((c) => (
                  <li key={c} className="flex gap-4">
                    <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-sun/15 text-sun">
                      <X className="size-4" />
                    </span>
                    <span className="text-lg leading-snug text-white/85">{c}</span>
                  </li>
                ))}
              </ol>
            </Reveal>

            {/* Arrow between the two columns */}
            <div aria-hidden className="flex items-center justify-center">
              <motion.span
                initial={{ scale: 0, rotate: -90 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={inView}
                transition={{ duration: 0.8, delay: 0.3, ease: easeOutExpo }}
                className="flex size-14 rotate-90 items-center justify-center rounded-full bg-leaf text-forest-950 lg:rotate-0"
              >
                <ArrowRight className="size-6 rotate-90 lg:rotate-0" />
              </motion.span>
            </div>

            <Reveal delay={0.15} className="rounded-[2rem] bg-paper p-7 text-ink sm:p-9">
              <p className="text-xs font-semibold tracking-[0.16em] text-brand uppercase">How we’ll uplift {county.display}</p>
              <ol className="mt-6 space-y-5">
                {county.plan.map((item) => {
                  const pillar = pillarById(item.pillar)
                  const Icon = pillar.icon
                  return (
                    <li key={item.text} className="flex gap-4">
                      <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                        <Check className="size-4" />
                      </span>
                      <span>
                        <span className="block text-lg leading-snug">{item.text}</span>
                        <Link
                          to={`/pillars#${pillar.id}`}
                          className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-forest-950 px-2.5 py-1 text-xs font-semibold text-leaf transition-colors hover:bg-forest-800"
                        >
                          <Icon className="size-3.5" />
                          Pillar {pillar.number} · {pillar.short}
                        </Link>
                      </span>
                    </li>
                  )
                })}
              </ol>
            </Reveal>
          </div>
          <DraftNote tone="dark" className="mt-8 max-w-2xl">
            This county profile is draft copy written from public information and the five pillars. The campaign
            must review it before launch.
          </DraftNote>
        </div>
      </section>

      {/* National plan */}
      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>Part of the national plan</Eyebrow>
            </Reveal>
            <h2 className="font-display mt-6 text-3xl leading-[1.08] font-semibold sm:text-5xl">
              <SplitText text={`${county.display}’s plan stands on ${usedPillars.length} of the 5 pillars.`} />
            </h2>
            <Reveal delay={0.1}>
              <MiniTemple lit={usedPillars} className="mt-10 max-w-sm" />
            </Reveal>
          </div>
          <div className="lg:col-span-7 lg:pt-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">National problems it tackles</p>
            <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {related.map((issue, i) => {
                const Icon = issue.icon
                return (
                  <motion.li
                    key={issue.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={inView}
                    transition={{ duration: 0.8, delay: i * 0.06, ease: easeOutExpo }}
                  >
                    <Link to={`/issues#${issue.id}`} className="group flex items-center gap-5 py-5">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-forest-950 text-leaf transition-transform duration-500 group-hover:-rotate-6">
                        <Icon className="size-5" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold tracking-[0.12em] text-sun uppercase">{issue.category}</span>
                        <span className="font-display mt-1 block text-xl font-semibold sm:text-2xl">{issue.fix}</span>
                        <span className="mt-0.5 block text-sm text-muted line-through decoration-sun/50">{issue.problem}</span>
                      </span>
                      <ArrowUpRight className="size-5 shrink-0 text-ink/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                    </Link>
                  </motion.li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Neighbours and prev / next */}
      <section className="bg-paper-dark py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Neighbouring counties</p>
          <ul className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {neighboursOf(county).map((n) => (
              <li key={n.slug}>
                <Link
                  to={countyPath(n)}
                  onMouseMove={trackSpotlight}
                  className="spotlight group flex h-full flex-col rounded-[1.5rem] border border-ink/10 bg-paper p-5 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="text-xs font-semibold text-sun tabular-nums">{pad3(n.code)}</span>
                  <span className="font-display mt-2 text-2xl font-semibold">{n.display}</span>
                  <span className="mt-1 line-clamp-2 text-sm text-muted">{n.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Other counties" className="mt-14 grid gap-3 sm:grid-cols-2">
            {[
              { c: prev, label: 'Previous county', dir: 'prev' as const },
              { c: next, label: 'Next county', dir: 'next' as const },
            ].map(({ c, label, dir }) => (
              <Link
                key={dir}
                to={countyPath(c)}
                className={`group relative overflow-hidden rounded-[2rem] bg-forest-950 p-7 text-white sm:p-9 ${dir === 'next' ? 'sm:text-right' : ''}`}
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-brand transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-y-100" />
                <span className={`relative flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-white/50 uppercase ${dir === 'next' ? 'sm:justify-end' : ''}`}>
                  {dir === 'prev' && <ArrowLeft className="size-4" />}
                  {label}
                  {dir === 'next' && <ArrowRight className="size-4" />}
                </span>
                <span className="font-display relative mt-3 block text-4xl font-semibold sm:text-5xl">
                  <span className="mr-3 text-xl text-sun tabular-nums group-hover:text-paper">{pad3(c.code)}</span>
                  {c.display}
                </span>
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  )
}
