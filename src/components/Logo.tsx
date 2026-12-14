type LogoProps = { tone?: 'light' | 'dark'; className?: string }

/** Vector take on the campaign mark: a red sun rising over green hills, with the MARAGA ’27 wordmark. */
export function Logo({ tone = 'light', className = '' }: LogoProps) {
  const word = tone === 'light' ? '#ffffff' : '#0a1f15'
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 48 40" className="h-8 w-auto" aria-hidden>
        <circle cx="26" cy="17" r="12" fill="#e5412f" />
        <path d="M2 26c8-6 17-7 25-3.5S41 26 46 24v4c-5 2-11 1.5-19-2S10 22 2 28z" fill="#3fae5a" />
        <path d="M2 32c9-6 18-6.5 26-3s14 3.5 18 1.5V35c-4 2-10 2-18-1.5S11 30 2 36z" fill="#1f8a45" />
      </svg>
      <span className="font-sans text-[1.15rem] font-bold tracking-[0.08em] whitespace-nowrap" style={{ color: word }}>
        MARAGA <span className="text-sun">’27</span>
      </span>
    </span>
  )
}
