import { Marquee } from '../../components/Marquee'
import { values } from '../../data/site'

// Integrity, justice, accountability, constitution, transparency, unity.
const kiswahili = ['Uadilifu', 'Haki', 'Uwajibikaji', 'Katiba', 'Uwazi', 'Umoja']

export function ValuesMarquee() {
  return (
    <section aria-label="Our values" className="relative overflow-hidden border-y border-white/10 bg-forest-950 py-6 text-white">
      <Marquee baseVelocity={-1.4} skew className="mask-fade-x">
        {values.map((v) => (
          <span key={v} className="flex items-center">
            <span className="font-display px-7 py-1 text-5xl leading-[1.15] font-semibold sm:text-7xl">{v}</span>
            <span aria-hidden className="size-3 shrink-0 rounded-full bg-sun sm:size-4" />
          </span>
        ))}
      </Marquee>
      <Marquee baseVelocity={1.1} skew className="mask-fade-x">
        {kiswahili.map((v) => (
          <span key={v} lang="sw" className="flex items-center">
            <span className="font-display text-outline px-7 py-1 text-5xl leading-[1.15] font-semibold text-white/55 sm:text-7xl">
              {v}
            </span>
            <span aria-hidden className="text-2xl text-leaf sm:text-3xl">✦</span>
          </span>
        ))}
      </Marquee>
    </section>
  )
}
