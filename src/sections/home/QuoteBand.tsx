import { ScrollQuote } from '../../components/ScrollQuote'

export function QuoteBand() {
  return (
    <section className="grain relative overflow-hidden bg-forest-950 px-4 py-32 text-white sm:px-6 sm:py-48">
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 size-[36rem] rounded-full bg-sun/15 blur-[140px]" />
      <ScrollQuote
        quote="“The greatness of any nation lies in its fidelity to the constitution and adherence to the rule of law and above all respect to God.”"
        cite="Chief Justice Maraga, Supreme Court ruling, 2017"
        highlight={['constitution', 'rule', 'law']}
      />
    </section>
  )
}
