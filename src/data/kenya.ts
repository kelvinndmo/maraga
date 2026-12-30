/**
 * Simplified geography for the counties map. Coordinates are [longitude, latitude] and are
 * approximate: good enough for an illustrative map, not for anything that needs precision.
 */
type LonLat = [number, number]

/** Equirectangular projection into the map's 510×600 viewBox (Kenya sits on the equator). */
const SCALE = 56
export const mapSize = { width: 510, height: 600 }
export const project = ([lon, lat]: LonLat): [number, number] => [(lon - 33) * SCALE, (5.6 - lat) * SCALE]

const toPath = (points: LonLat[]) =>
  points.map((p, i) => `${i ? 'L' : 'M'}${project(p).map((n) => n.toFixed(1)).join(' ')}`).join('') + 'Z'

// National border, clockwise from the Uganda / South Sudan tripoint (includes the Ilemi Triangle).
const border: LonLat[] = [
  [33.99, 4.22], [34.39, 4.61], [35.27, 5.0], [35.82, 4.78], [36.04, 4.45], [36.9, 4.42], [38.1, 3.6],
  [39.05, 3.52], [39.85, 3.85], [40.77, 4.26], [41.17, 3.94], [41.9, 3.98], [40.99, 2.83], [40.99, -0.86],
  [41.56, -1.67], [41.2, -1.95], [40.9, -2.2], [40.6, -2.55], [40.24, -2.7], [40.12, -3.27], [39.85, -3.68],
  [39.66, -4.06], [39.42, -4.45], [39.2, -4.67], [37.75, -3.58], [37.65, -3.05], [34.0, -1.04], [33.92, -0.45],
  [33.97, 0.23], [34.11, 0.46], [34.4, 0.82], [34.52, 1.13], [34.8, 1.25], [34.98, 1.65], [34.95, 2.45],
  [34.65, 3.15], [34.42, 3.7],
]

const lakeTurkana: LonLat[] = [
  [35.96, 4.44], [35.9, 4.1], [35.95, 3.7], [36.05, 3.3], [36.12, 2.95], [36.3, 2.65], [36.55, 2.42],
  [36.72, 2.45], [36.62, 2.75], [36.45, 3.05], [36.32, 3.5], [36.25, 3.95], [36.24, 4.43],
]

// Kenya's share of Lake Victoria, including the Winam Gulf.
const lakeVictoria: LonLat[] = [
  [34.0, -1.04], [33.92, -0.45], [33.97, 0.23], [34.03, 0.02], [34.25, -0.12], [34.5, -0.07], [34.76, -0.1],
  [34.72, -0.26], [34.58, -0.36], [34.45, -0.5], [34.28, -0.48], [34.18, -0.62], [34.1, -0.85], [34.07, -1.02],
]

export const shapes = {
  border: toPath(border),
  lakeTurkana: toPath(lakeTurkana),
  lakeVictoria: toPath(lakeVictoria),
}

export type CountyPoint = { code: number; name: string; x: number; y: number }

// Names match `counties` in site.ts (the order the volunteer form uses); codes are the official 001–047.
const countyCoords: [string, LonLat][] = [
  ['Mombasa', [39.6, -4.0]],
  ['Kwale', [39.15, -4.2]],
  ['Kilifi', [39.65, -3.2]],
  ['Tana River', [39.6, -1.4]],
  ['Lamu', [40.75, -2.05]],
  ['Taita/Taveta', [38.45, -3.4]],
  ['Garissa', [40.1, -0.4]],
  ['Wajir', [40.1, 1.8]],
  ['Mandera', [40.95, 3.4]],
  ['Marsabit', [37.7, 2.9]],
  ['Isiolo', [38.7, 0.8]],
  ['Meru', [37.8, 0.15]],
  ['Tharaka-Nithi', [37.85, -0.25]],
  ['Embu', [37.65, -0.6]],
  ['Kitui', [38.3, -1.35]],
  ['Machakos', [37.35, -1.3]],
  ['Makueni', [37.8, -2.15]],
  ['Nyandarua', [36.5, -0.3]],
  ['Nyeri', [36.95, -0.4]],
  ['Kirinyaga', [37.3, -0.55]],
  ['Murang’a', [37.0, -0.8]],
  ['Kiambu', [36.85, -1.05]],
  ['Turkana', [35.6, 3.3]],
  ['West Pokot', [35.3, 1.7]],
  ['Samburu', [37.0, 1.5]],
  ['Trans Nzoia', [34.95, 1.05]],
  ['Uasin Gishu', [35.3, 0.55]],
  ['Elgeyo/Marakwet', [35.55, 0.9]],
  ['Nandi', [35.1, 0.2]],
  ['Baringo', [35.97, 0.85]],
  ['Laikipia', [36.8, 0.35]],
  ['Nakuru', [36.05, -0.45]],
  ['Narok', [35.75, -1.3]],
  ['Kajiado', [36.8, -2.1]],
  ['Kericho', [35.35, -0.35]],
  ['Bomet', [35.3, -0.8]],
  ['Kakamega', [34.8, 0.35]],
  ['Vihiga', [34.72, 0.07]],
  ['Bungoma', [34.65, 0.75]],
  ['Busia', [34.2, 0.35]],
  ['Siaya', [34.3, 0.05]],
  ['Kisumu', [34.85, -0.15]],
  ['Homa Bay', [34.5, -0.65]],
  ['Migori', [34.45, -1.05]],
  ['Kisii', [34.75, -0.75]],
  ['Nyamira', [34.95, -0.6]],
  ['Nairobi City', [36.82, -1.29]],
]

export const countyPoints: CountyPoint[] = countyCoords.map(([name, ll], i) => {
  const [x, y] = project(ll)
  return { code: i + 1, name, x, y }
})

export const NAIROBI = countyPoints.length - 1

/** Official county code as three digits, e.g. 047. */
export const pad3 = (n: number) => String(n).padStart(3, '0')
/** Display name: 'Taita/Taveta' → 'Taita–Taveta', 'Nairobi City' → 'Nairobi'. */
export const shortName = (name: string) => name.replace(' City', '').replace('/', '–')

/** Links each county to its nearest neighbours: a decorative mesh, not real borders. */
export const countyLinks: [number, number][] = (() => {
  const seen = new Set<string>()
  const links: [number, number][] = []
  countyPoints.forEach((a, i) => {
    countyPoints
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y) }))
      .filter(({ j }) => j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (!seen.has(key)) {
          seen.add(key)
          links.push([i, j])
        }
      })
  })
  return links
})()

export const places = {
  mountKenya: project([37.3, -0.15]),
  equatorY: project([0, 0])[1],
  lakeTurkanaLabel: project([36.9, 3.55]),
  lakeVictoriaLabel: project([33.3, -0.6]),
  ocean: project([41.3, -3.15]),
  rift: project([36.15, 1.7]),
  neighbours: [
    { name: 'Uganda', at: project([33.35, 1.6]), rotate: -90 },
    { name: 'Tanzania', at: project([35.9, -3.4]), rotate: 0 },
    { name: 'Ethiopia', at: project([38.6, 4.75]), rotate: 0 },
    { name: 'Somalia', at: project([41.55, 1.2]), rotate: 90 },
  ],
}
