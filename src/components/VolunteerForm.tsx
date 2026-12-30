import { CheckCircle2, ChevronDown, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { counties, interests } from '../data/site'

const field =
  'w-full rounded-md border border-ink/30 bg-white px-3.5 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-brand focus:ring-2 focus:ring-brand/25'

const label = 'mb-1.5 block text-sm font-semibold text-ink'

export function VolunteerForm() {
  const [selected, setSelected] = useState<string[]>([])
  const [status, setStatus] = useState<'idle' | 'sending' | 'done'>('idle')
  const [firstName, setFirstName] = useState('')

  // The counties map (and links like /join?county=Kisumu) can pre-select the county.
  const [params] = useSearchParams()
  const fromUrl = params.get('county')
  const [county, setCounty] = useState(fromUrl && counties.includes(fromUrl) ? fromUrl : '')
  const [lastFromUrl, setLastFromUrl] = useState(fromUrl)
  if (fromUrl !== lastFromUrl) {
    setLastFromUrl(fromUrl)
    if (fromUrl && counties.includes(fromUrl)) setCounty(fromUrl)
  }

  const toggle = (item: string) =>
    setSelected((s) => (s.includes(item) ? s.filter((i) => i !== item) : [...s, item]))

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    setFirstName(String(data.firstName ?? ''))
    setStatus('sending')
    // TODO: POST { ...data, interests: selected } to the campaign's volunteer endpoint.
    await new Promise((r) => setTimeout(r, 1200))
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <div className="rounded-lg bg-white p-6 text-ink sm:p-10" role="status">
        <CheckCircle2 className="size-10 text-brand" />
        <h3 className="font-display mt-4 text-3xl font-semibold">Asante{firstName ? `, ${firstName}` : ''}.</h3>
        <p className="mt-3 max-w-md text-lg text-ink/80">
          You’re part of the movement now. Our team in your county will be in touch about next steps.
        </p>
        <button
          type="button"
          onClick={() => {
            setSelected([])
            setStatus('idle')
          }}
          className="mt-6 font-semibold text-brand underline-offset-4 hover:underline"
        >
          Register someone else
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 rounded-lg bg-white p-6 text-ink sm:p-10">
      <div>
        <h3 className="font-display text-2xl font-semibold sm:text-3xl">Volunteer with the campaign</h3>
        
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className={label}>First name</label>
          <input id="firstName" name="firstName" required autoComplete="given-name" className={field} />
        </div>
        <div>
          <label htmlFor="lastName" className={label}>Last name</label>
          <input id="lastName" name="lastName" required autoComplete="family-name" className={field} />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone number</label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} placeholder="07XX XXX XXX" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email address</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="county" className={label}>County</label>
          <div className="relative">
            <select
              id="county"
              name="county"
              required
              value={county}
              onChange={(e) => setCounty(e.target.value)}
              className={`${field} appearance-none pr-10`}
            >
              <option value="" disabled>
                Select your county
              </option>
              {counties.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink/50" />
          </div>
        </div>
      </div>

      <fieldset>
        <legend className={label}>How would you like to help?</legend>
        <div className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {interests.map((item) => (
            <label key={item} className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                checked={selected.includes(item)}
                onChange={() => toggle(item)}
                className="mt-1 size-4 shrink-0 accent-[var(--color-brand)]"
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="about" className={label}>
          Tell us about yourself <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea id="about" name="about" rows={3} className={`${field} resize-none`} />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-brand py-3.5 font-semibold text-white transition-colors hover:bg-forest-700 disabled:opacity-70"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Sending…
          </>
        ) : (
          'Sign me up'
        )}
      </button>
    </form>
  )
}
