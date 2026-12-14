import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check, ChevronDown, Loader2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { counties, interests } from '../data/site'
import { easeOutExpo } from '../lib/motion'

const field =
  'w-full rounded-2xl border border-ink/10 bg-white px-4 py-3.5 text-ink placeholder:text-ink/35 transition-[border-color,box-shadow] duration-300 outline-none focus:border-brand focus:ring-4 focus:ring-brand/15'

const label = 'mb-2 block text-sm font-medium text-ink/80'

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

  return (
    <div className="relative overflow-hidden rounded-[2rem] bg-paper p-6 text-ink shadow-[0_40px_100px_-40px_rgba(0,0,0,0.5)] sm:p-10">
      <AnimatePresence mode="wait" initial={false}>
        {status !== 'done' ? (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-display text-3xl font-semibold">Join the Voter Drive</h3>
              <p className="mt-2 text-muted">Thousands of Kenyans are already working for change. Add your name.</p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={label}>First name</label>
                <input id="firstName" name="firstName" required autoComplete="given-name" className={field} placeholder="Wanjiku" />
              </div>
              <div>
                <label htmlFor="lastName" className={label}>Last name</label>
                <input id="lastName" name="lastName" required autoComplete="family-name" className={field} placeholder="Otieno" />
              </div>
              <div>
                <label htmlFor="phone" className={label}>Phone number</label>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" className={field} placeholder="07XX XXX XXX" />
              </div>
              <div>
                <label htmlFor="email" className={label}>Email address</label>
                <input id="email" name="email" type="email" required autoComplete="email" className={field} placeholder="you@example.com" />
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
                    className={`${field} appearance-none pr-10 ${county ? 'border-brand/40' : ''}`}
                  >
                    <option value="" disabled>
                      Select your county
                    </option>
                    {counties.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-ink/40" />
                </div>
              </div>
            </div>

            <fieldset>
              <legend className={label}>How would you like to help?</legend>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => {
                  const on = selected.includes(item)
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      layout
                      onClick={() => toggle(item)}
                      aria-pressed={on}
                      whileTap={{ scale: 0.95 }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                        on
                          ? 'border-brand bg-brand text-white'
                          : 'border-ink/10 bg-white text-ink/70 hover:border-ink/30'
                      }`}
                    >
                      <AnimatePresence initial={false}>
                        {on && (
                          <motion.span
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: 'auto', opacity: 1 }}
                            exit={{ width: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <Check className="size-3.5" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                      {item}
                    </motion.button>
                  )
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="about" className={label}>
                Tell us about yourself <span className="text-ink/40">(optional)</span>
              </label>
              <textarea id="about" name="about" rows={3} className={`${field} resize-none`} />
            </div>

            <motion.button
              type="submit"
              disabled={status === 'sending'}
              whileTap={{ scale: 0.98 }}
              className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand py-4 font-semibold text-white transition-colors hover:bg-brand-bright disabled:opacity-70"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="size-5 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Join the Voter Drive
                  <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="flex min-h-[28rem] flex-col items-center justify-center text-center"
            role="status"
          >
            <motion.svg viewBox="0 0 80 80" className="size-24" initial="hidden" animate="show">
              <motion.circle
                cx="40"
                cy="40"
                r="36"
                fill="none"
                stroke="var(--color-brand)"
                strokeWidth="4"
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { duration: 0.8, ease: easeOutExpo } } }}
              />
              <motion.path
                d="M25 41l10 10 20-22"
                fill="none"
                stroke="var(--color-sun)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                variants={{ hidden: { pathLength: 0 }, show: { pathLength: 1, transition: { delay: 0.5, duration: 0.5 } } }}
              />
            </motion.svg>
            <h3 className="font-display mt-8 text-4xl font-semibold">
              Asante{firstName ? `, ${firstName}` : ''}!
            </h3>
            <p className="mt-3 max-w-sm text-muted">
              You’re part of the movement now. Our team in your county will be in touch about next steps.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelected([])
                setStatus('idle')
              }}
              className="mt-8 text-sm font-semibold text-brand underline-offset-4 hover:underline"
            >
              Register someone else
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
