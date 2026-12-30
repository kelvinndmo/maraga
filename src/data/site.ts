import type { LucideIcon } from 'lucide-react'
import { GraduationCap, HeartPulse, Landmark, Scale, TrendingUp } from 'lucide-react'

// Images are served from the live site for now. Copy them into /public before shipping.
export const images = {
  // Hotlinked from the live campaign site (its old /DAVID.jpeg and /MARAGA.jpg paths now 404).
  // The portrait original is 3932x5898 (~4 MB): self-host a resized copy before launch.
  portrait: 'https://davidmaraga.info/images/IMG_2052.jpg',
  speaking: 'https://www.davidmaraga.com/uploads/d6d6eed8-8a57-47b0-ae27-66806bffec83.jpg',
}

export const links = {
  donate: 'https://donations.davidmaraga.com/',
  twitter: 'https://twitter.com/dkmaraga',
  youtube: 'https://www.youtube.com/@dkmaraga',
  phone: '+254746900027',
  phoneLabel: '+254 746 900 027',
  address: '82 Westlands Rd, Nairobi, Kenya',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Issues', to: '/issues' },
  { label: 'Pillars', to: '/pillars' },
  { label: 'Counties', to: '/counties' },
  { label: 'Press', to: '/press' },
]

export const values = [
  'Integrity',
  'Justice',
  'Accountability',
  'Rule of Law',
  'Transparency',
  'Reset',
  'Restore',
  'Rebuild',
]

export const stats = [
  { value: 14, from: 0, suffix: 'th', label: 'Chief Justice & President of the Supreme Court of Kenya' },
  { value: 1250, from: 0, suffix: '+', label: 'Court of Appeal judgments personally authored' },
  { value: 2017, from: 1990, suffix: '', label: 'Led the first court in Africa to annul a presidential election' },
  { value: 47, from: 0, suffix: '', label: 'Counties. One Constitution. One Kenya.' },
]

export type Pillar = {
  id: string
  number: string
  title: string
  short: string
  summary: string
  icon: LucideIcon
  points: string[]
}

export const pillars: Pillar[] = [
  {
    id: 'education',
    number: '01',
    title: 'Education, Youth, Innovation & Technology',
    short: 'Education & Youth',
    summary:
      'Equip young Kenyans for leadership, invention and ownership of the nation’s destiny — beyond survival and dependency.',
    icon: GraduationCap,
    points: [
      'Basic, secondary and tertiary education',
      'Technology, technical training, innovation and skill development',
    ],
  },
  {
    id: 'economy',
    number: '02',
    title: 'Economy & Sustainable Development',
    short: 'Economy',
    summary:
      'Live within our means, end reckless borrowing and build an economy that serves citizens before those in power.',
    icon: TrendingUp,
    points: [
      'Fiscal policy, financial and debt management',
      'Industry, manufacturing and trade',
      'Agriculture and food sovereignty',
      'Infrastructural renewal and development',
      'Environment and industrial policy',
      'Land use policy and planning',
    ],
  },
  {
    id: 'healthcare',
    number: '03',
    title: 'Healthcare, Equity and Social Justice',
    short: 'Healthcare & Equity',
    summary:
      'A health system that saves lives instead of adding layers of inefficiency — and dignity for every Kenyan.',
    icon: HeartPulse,
    points: [
      'Health policy and healthcare',
      'Housing',
      'Social welfare — pensions and old age',
      'Gender, marginalized, minority and vulnerable groups',
      'Diaspora affairs and welfare',
    ],
  },
  {
    id: 'pan-africanism',
    number: '04',
    title: 'Pan-Africanism and International Relations',
    short: 'Pan-Africanism',
    summary:
      'A sovereign Kenya that stands in solidarity with its neighbours and negotiates in the interest of its people.',
    icon: Landmark,
    points: [
      'Foreign policy',
      'Regional integration, solidarity and Pan-Africanism',
      'Foreign policy and international relations',
      'Multilateral institutions',
    ],
  },
  {
    id: 'accountability',
    number: '05',
    title: 'Accountability, Rule of Law and Constitutionalism',
    short: 'Rule of Law',
    summary:
      'Return to the Constitution we gave ourselves. Sovereign power belongs to the people of Kenya.',
    icon: Scale,
    points: [
      'Constitutional institutional renewal and strengthening',
      'Integrity, leadership and accountability',
      'De-concentration, decentralization & inter-governmental relations',
      'Public service and professionalism',
      'Public participation',
    ],
  },
]

export const videos = [
  { id: 'gGLYRu70m6A', title: 'Karibu Nyumbani CJ Maraga' },
  { id: '68dRwse8g4M', title: 'Register as a Member of UGM Party today' },
  { id: 'Ipfy_w3OSQo', title: 'Register as a Member of UGM Party — join the movement' },
]

export const timeline = [
  { year: '1951', title: 'Born in Nyamira County', body: 'David Kenani Maraga is born on 12 January 1951.' },
  {
    year: 'Law',
    title: 'A grounding in the law',
    body: 'Bachelor of Laws, University of Nairobi; post-graduate diploma, Kenya School of Law; Master of Laws, University of Nairobi.',
  },
  {
    year: '2016',
    title: '14th Chief Justice of Kenya',
    body: 'Sworn in as Chief Justice and President of the Supreme Court in October 2016.',
  },
  {
    year: '2017',
    title: 'Annuls a presidential election',
    body: 'Leads the Supreme Court in nullifying the presidential election — the first such ruling in Africa.',
  },
  {
    year: 'Reform',
    title: 'Rebuilds the Judiciary',
    body: 'Digital e-filing, the Judiciary Committee on Elections, mobile courts in remote areas, cleared case backlogs and internal anti-corruption systems.',
  },
  {
    year: '2020',
    title: 'Holds Parliament to the Constitution',
    body: 'Advises the President to dissolve Parliament over its failure to enact the two-thirds gender rule.',
  },
  {
    year: '2021',
    title: 'Retires — and keeps serving',
    body: 'Retires in January 2021 and remains active in civic life, mentoring youth and speaking on democracy and governance.',
  },
  {
    year: '2027',
    title: 'Presidential candidate',
    body: 'Answers the call to Reset, Restore and Rebuild Kenya.',
  },
]

export const interests = [
  'Fund Raising / Donating',
  'Civic Education',
  'Community Organization',
  'Issue Based Organizing',
  'Digital Organizing',
  'Volunteer Recruitment & Training',
]

export const counties = [
  'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita/Taveta', 'Garissa', 'Wajir', 'Mandera',
  'Marsabit', 'Isiolo', 'Meru', 'Tharaka-Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua',
  'Nyeri', 'Kirinyaga', 'Murang’a', 'Kiambu', 'Turkana', 'West Pokot', 'Samburu', 'Trans Nzoia',
  'Uasin Gishu', 'Elgeyo/Marakwet', 'Nandi', 'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado',
  'Kericho', 'Bomet', 'Kakamega', 'Vihiga', 'Bungoma', 'Busia', 'Siaya', 'Kisumu', 'Homa Bay',
  'Migori', 'Kisii', 'Nyamira', 'Nairobi City',
]
