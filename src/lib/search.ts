import { allCounties, countyPath } from '../data/counties'
import { issues } from '../data/issues'
import { press, pressUrl } from '../data/press'
import { pillars } from '../data/site'

const OPEN_EVENT = 'maraga:open-search'

/** Opens the site-wide search palette from anywhere (e.g. the navbar button). */
export const openSearch = () => window.dispatchEvent(new Event(OPEN_EVENT))
export const onOpenSearch = (handler: () => void) => {
  window.addEventListener(OPEN_EVENT, handler)
  return () => window.removeEventListener(OPEN_EVENT, handler)
}

export const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform)
export const shortcutLabel = isMac ? '⌘K' : 'Ctrl K'

export type SearchKind = 'Pages' | 'Counties' | 'Issues' | 'Pillars' | 'Statements'

export type SearchItem = {
  key: string
  kind: SearchKind
  title: string
  subtitle: string
  to?: string
  href?: string
  haystack: string
}

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')

const item = (i: Omit<SearchItem, 'haystack'>, extra = ''): SearchItem => ({
  ...i,
  haystack: norm(`${i.title} ${i.subtitle} ${extra}`),
})

const index: SearchItem[] = [
  ...[
    ['Home', '/', 'Reset. Restore. Rebuild.'],
    ['About David Maraga', '/about', 'Former Chief Justice, biography and timeline'],
    ['Issues', '/issues', 'Ten problems Kenya faces and how we fix them'],
    ['Pillars', '/pillars', 'The five-pillar plan to rebuild Kenya'],
    ['Counties', '/counties', 'How each of the 47 counties will be uplifted'],
    ['Press', '/press', 'Statements from the campaign'],
    ['Join the movement', '/join', 'Volunteer, register and donate'],
  ].map(([title, to, subtitle]) => item({ key: `page-${to}`, kind: 'Pages', title, subtitle, to })),
  ...allCounties.map((c) =>
    item(
      { key: `county-${c.slug}`, kind: 'Counties', title: c.display, subtitle: `${c.region} · ${c.tagline}`, to: countyPath(c) },
      `${c.name} ${c.hq} county ${c.strengths.join(' ')}`,
    ),
  ),
  ...issues.map((i) =>
    item(
      { key: `issue-${i.id}`, kind: 'Issues', title: i.fix, subtitle: `${i.category} · ${i.problem}`, to: `/issues#${i.id}` },
      i.commitments.join(' '),
    ),
  ),
  ...pillars.map((p) =>
    item(
      { key: `pillar-${p.id}`, kind: 'Pillars', title: p.title, subtitle: `Pillar ${p.number} · ${p.summary}`, to: `/pillars#${p.id}` },
      p.points.join(' '),
    ),
  ),
  ...press.map((s) =>
    item({ key: `press-${s.slug}`, kind: 'Statements', title: s.title, subtitle: s.excerpt, href: pressUrl(s.slug) }),
  ),
]

const limits: Record<SearchKind, number> = { Pages: 7, Counties: 6, Issues: 5, Pillars: 5, Statements: 5 }
export const kinds: SearchKind[] = ['Pages', 'Counties', 'Issues', 'Pillars', 'Statements']

/** Every word of the query must appear; title matches rank first. */
export function search(query: string): SearchItem[] {
  const words = norm(query).split(/\s+/).filter(Boolean)
  if (!words.length) {
    return [
      ...index.filter((i) => i.kind === 'Pages'),
      ...index.filter((i) => i.kind === 'Issues').slice(0, 3),
    ]
  }
  const scored = index
    .filter((i) => words.every((w) => i.haystack.includes(w)))
    .map((i) => {
      const t = norm(i.title)
      const score = t.startsWith(words[0]) ? 3 : words.every((w) => t.includes(w)) ? 2 : 1
      return { i, score }
    })
    .sort((a, b) => b.score - a.score)
  return kinds.flatMap((k) =>
    scored
      .filter((s) => s.i.kind === k)
      .slice(0, limits[k])
      .map((s) => s.i),
  )
}
