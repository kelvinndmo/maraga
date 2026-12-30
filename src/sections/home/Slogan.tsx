// The three words of the slogan, on the three colours of the flag.
const steps = [
  { word: 'Reset', line: 'End reckless borrowing. End corruption.', bg: 'bg-[#111111]' },
  { word: 'Restore', line: 'Put the Constitution back in charge.', bg: 'bg-[#b01212]' },
  { word: 'Rebuild', line: 'Build Kenya around its young people.', bg: 'bg-[#0b6b2c]' },
]

export function Slogan() {
  return (
    <section aria-label="Reset. Restore. Rebuild.">
      <ol className="grid text-white md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.word} className={`${s.bg} px-6 py-12 sm:px-10 md:py-20 lg:px-14`}>
            <p className="text-sm font-semibold text-white/70 tabular-nums">0{i + 1}</p>
            <h2 className="font-display mt-2 text-5xl font-bold lg:text-6xl">{s.word}</h2>
            <p className="mt-3 max-w-xs text-xl leading-snug text-white/90">{s.line}</p>
          </li>
        ))}
      </ol>

      <figure className="mx-auto max-w-5xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <blockquote className="font-display text-2xl leading-tight font-semibold sm:text-4xl">
          “The greatness of any nation lies in its fidelity to the constitution and adherence to the rule of law and
          above all respect to God.”
        </blockquote>
        <figcaption className="mt-5 text-muted">Chief Justice David Maraga, Supreme Court ruling, 2017</figcaption>
      </figure>
    </section>
  )
}
