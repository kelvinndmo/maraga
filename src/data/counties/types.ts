export type Region =
  | 'Coast'
  | 'North Eastern'
  | 'Eastern'
  | 'Central'
  | 'Rift Valley'
  | 'Western'
  | 'Nyanza'
  | 'Nairobi'

/** Matches the `id` of each pillar in src/data/site.ts. */
export type PillarId = 'education' | 'economy' | 'healthcare' | 'pan-africanism' | 'accountability'

/**
 * DRAFT COPY: the campaign has not published county-level plans. These profiles are written from
 * general, widely known facts about each county and the five published pillars, and must be reviewed
 * and approved by the campaign before launch.
 */
export type CountyProfile = {
  /** Must match the county's entry in `counties` (src/data/site.ts) exactly, e.g. 'Taita/Taveta'. */
  name: string
  slug: string
  region: Region
  /** County headquarters town. */
  hq: string
  /** One short, evocative line about the county (max ~60 characters). */
  tagline: string
  /** Three things that power the county: industries, resources, landmarks (2–4 words each). */
  strengths: [string, string, string]
  /** Three local priorities, phrased as the problem people face (max ~90 characters each). */
  challenges: [string, string, string]
  /** Three or four commitments, each tied to one of the five pillars (max ~140 characters each). */
  plan: { pillar: PillarId; text: string }[]
}
