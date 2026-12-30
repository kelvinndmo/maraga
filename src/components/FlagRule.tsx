// The Kenyan flag's bands, top to bottom, with its white fimbriations.
const bands = [
  { color: '#000000', h: 'h-[4px]' },
  { color: '#ffffff', h: 'h-px' },
  { color: '#bb0000', h: 'h-[3px]' },
  { color: '#ffffff', h: 'h-px' },
  { color: '#006600', h: 'h-[4px]' },
]

/** A thin full-width rule in the colours of the flag. */
export function FlagRule({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`flex flex-col ${className}`}>
      {bands.map((b, i) => (
        <span key={i} className={`block ${b.h}`} style={{ backgroundColor: b.color }} />
      ))}
    </div>
  )
}
