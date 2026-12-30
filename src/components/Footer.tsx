import { Link } from 'react-router-dom'
import { links, nav } from '../data/site'
import { FlagRule } from './FlagRule'
import { Logo } from './Logo'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="bg-forest-950 text-white">
      <FlagRule />
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-white/70">
              Together, we can restore integrity, rebuild our institutions, and reset our nation’s course toward
              prosperity and justice.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white/60">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {[...nav, { label: 'Volunteer', to: '/join' }].map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-white/85 underline-offset-4 hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold text-white/60">Follow</h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: 'X (Twitter)', href: links.twitter },
                { label: 'YouTube', href: links.youtube },
                { label: 'Donate', href: links.donate },
              ].map((item) => (
                <li key={item.href}>
                  <a href={item.href} target="_blank" rel="noreferrer" className="text-white/85 underline-offset-4 hover:underline">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white/60">Campaign headquarters</h3>
            <address className="mt-4 space-y-2.5 text-white/85 not-italic">
              <p>{links.address}</p>
              <p>
                <a href={`tel:${links.phone}`} className="underline-offset-4 hover:underline">
                  {links.phoneLabel}
                </a>
              </p>
            </address>
          </div>
        </div>

        <p className="mt-12 border-t border-white/15 pt-6 text-sm text-white/55">
          © {year} David Maraga Presidential Campaign. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
