import { countyPoints, shortName } from '../kenya'
import { part1 } from './part1'
import { part2 } from './part2'
import { part3 } from './part3'
import type { CountyProfile, Region } from './types'

export type { CountyProfile, PillarId, Region } from './types'

/** A county profile joined with its official code and its position on the map. */
export type County = CountyProfile & {
  /** Index into `countyPoints` (official code minus one). */
  index: number
  code: number
  display: string
  x: number
  y: number
}

const profiles = [...part1, ...part2, ...part3]

export const allCounties: County[] = countyPoints.map((pt, index) => {
  const profile = profiles.find((p) => p.name === pt.name)
  if (!profile) throw new Error(`Missing county profile for ${pt.name}`)
  return { ...profile, index, code: pt.code, display: shortName(pt.name), x: pt.x, y: pt.y }
})

export const countyBySlug = (slug: string | undefined) => allCounties.find((c) => c.slug === slug)

export const regions: Region[] = ['Nairobi', 'Central', 'Coast', 'Eastern', 'North Eastern', 'Nyanza', 'Rift Valley', 'Western']

/** The closest counties on the map, nearest first. */
export function neighboursOf(county: County, count = 4): County[] {
  return allCounties
    .filter((c) => c !== county)
    .map((c) => ({ c, d: Math.hypot(c.x - county.x, c.y - county.y) }))
    .sort((a, b) => a.d - b.d)
    .slice(0, count)
    .map(({ c }) => c)
}

export const countyPath = (county: Pick<County, 'slug'>) => `/counties/${county.slug}`
