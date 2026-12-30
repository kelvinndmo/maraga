import type { LucideIcon } from 'lucide-react'
import {
  Banknote,
  CloudRainWind,
  Globe,
  GraduationCap,
  HeartPulse,
  Rocket,
  ScanSearch,
  ScrollText,
  ShieldAlert,
  Vote,
} from 'lucide-react'
import type { PillarId } from './counties/types'

/**
 * The problems Kenya faces and how the campaign would fix them.
 *
 * Problems, quotes and figures come from the campaign's own press statements (linked by slug in
 * `statements`) and campaign materials. The fixes and commitments are DRAFT COPY written to match
 * those statements and the five pillars; the campaign must review and approve them before launch.
 */
export type Issue = {
  id: string
  category: string
  problem: string
  fix: string
  problemBody: string
  /** A headline number, only where the campaign has published it. */
  figure?: { value: string; label: string }
  /** Verbatim from the linked statement. */
  quote: { text: string; source: string }
  commitments: [string, string, string]
  pillar: PillarId
  statements: string[]
  icon: LucideIcon
}

export const issues: Issue[] = [
  {
    id: 'debt',
    category: 'Public debt',
    problem: 'Borrowing is bankrupting the nation.',
    fix: 'Live within our means.',
    problemBody:
      'Public debt has ballooned since 2013, and loans meant to build the country have too often been looted. Most of what Kenyans pay in tax now goes to servicing debt, not to schools, hospitals or roads.',
    figure: { value: '79.8%', label: 'of ordinary revenue goes to servicing public debt' },
    quote: {
      text: 'The way out is not more reckless loans. It is finding efficiency in government — cutting duplication, waste, and vanity projects — and ending corruption once and for all.',
      source: 'Ruto’s Economic Recklessness Must End',
    },
    commitments: [
      'Publish an independent audit of public debt: who borrowed, for what, and where the money went.',
      'Cut duplication, waste and vanity projects across national government.',
      'Borrow only for projects that pay for themselves, approved openly by Parliament.',
    ],
    pillar: 'economy',
    statements: [
      'state-of-the-nation-the-way-forward',
      'ruto-s-economic-recklessness-must-end',
      'kenya-is-not-on-the-road-to-singapore-pretending-otherwise-is-dangerous',
    ],
    icon: Banknote,
  },
  {
    id: 'corruption',
    category: 'Corruption',
    problem: 'Public money keeps disappearing.',
    fix: 'Follow every shilling.',
    problemBody:
      'Looting has become a method of government. Kenyans pay more and receive less, while those responsible face no consequences and expensive committees stand in for action.',
    quote: {
      text: 'The Kenyan people deserve a full accounting of where their money has gone and who has pocketed it.',
      source: 'An Irredeemable Presidency: A New Hope',
    },
    commitments: [
      'Give investigative and prosecuting agencies the independence and resources to act without fear or favour.',
      'Recover stolen assets and prosecute offenders, regardless of title or office.',
      'Open up public procurement so citizens can scrutinise every contract.',
    ],
    pillar: 'accountability',
    statements: [
      'an-irredeemable-presidency-a-new-hope',
      'kenya-is-not-on-the-road-to-singapore-pretending-otherwise-is-dangerous',
      'rejecting-the-uda-odm-committee-on-10-point-agenda-and-nadco',
    ],
    icon: ScanSearch,
  },
  {
    id: 'healthcare',
    category: 'Healthcare',
    problem: 'Patients are paying for a broken system.',
    fix: 'Healthcare that saves lives.',
    problemBody:
      'The Social Health Authority was meant to protect families. Instead it has become another layer of inefficiency, detached from the suffering of patients on the ground.',
    quote: {
      text: 'Those who have colluded to defraud the nation, regardless of title or office, must face the full force of the law.',
      source: 'Restoring Accountability in the Health Sector',
    },
    commitments: [
      'Carry out a forensic audit of SHA and act on every finding.',
      'Fund primary care so every ward has a working, staffed health facility.',
      'Pay health facilities on time and publish how health money is spent.',
    ],
    pillar: 'healthcare',
    statements: [
      'maraga-announces-bold-action-to-restore-accountability-in-health-sector-orders-forensic-audit-of-sha',
      'the-tragedy-in-kiambu-cannot-be-ignored',
      'statement-on-ebola',
    ],
    icon: HeartPulse,
  },
  {
    id: 'education',
    category: 'Education',
    problem: 'A school system built for failure.',
    fix: 'Education that opens doors.',
    problemBody:
      'Too many young Kenyans leave school with failing grades and nowhere to go, while only a small elite makes it through. Talent is wasted in every county.',
    quote: {
      text: 'While we celebrate excellence, we must reject a system that produces massive failure and only a small elite that survives through the eye of a corrupt needle.',
      source: 'The State of Education in Kenya',
    },
    commitments: [
      'Fund basic, secondary and tertiary education properly and transparently.',
      'Expand technical and vocational training that leads to real jobs.',
      'Back teachers with fair pay, training and manageable class sizes.',
    ],
    pillar: 'education',
    statements: ['the-state-of-education-in-kenya'],
    icon: GraduationCap,
  },
  {
    id: 'youth',
    category: 'Youth & jobs',
    problem: 'Young people are locked out.',
    fix: 'Youth as wealth creators.',
    problemBody:
      'Educated young Kenyans cannot find work. They are told to hustle, or to look for jobs abroad, instead of being backed to build here at home.',
    quote: {
      text: 'Our youth are not “hustlers” at home or for hire in the global labour bazaar. They are wealth creators — custodians, guardians and stewards of the present and the future.',
      source: 'The Courage to Rebuild Kenya',
    },
    commitments: [
      'Back young innovators with affordable credit, workspace and a fair share of public contracts.',
      'Invest in digital skills and technology hubs in every county.',
      'Protect Kenyans working abroad, and make it possible to build a career at home.',
    ],
    pillar: 'education',
    statements: ['the-courage-to-rebuild-kenya', 'nikokadi-let-us-finish-well', 'the-state-of-our-nation'],
    icon: Rocket,
  },
  {
    id: 'security',
    category: 'Security & rights',
    problem: 'Citizens are abducted, not protected.',
    fix: 'Policing that serves the people.',
    problemBody:
      'Protesters have been killed, and critics abducted and detained without charge. Thousands of children go missing every year with little national attention.',
    figure: { value: '8,800+', label: 'children reported missing in 2024, up from 6,841 in 2022/23' },
    quote: {
      text: 'The crisis has not attracted the national attention it deserves as the numbers rise year after year.',
      source: 'Rising Cases of Missing Children',
    },
    commitments: [
      'Implement the police reforms recommended by the national taskforce Maraga chaired.',
      'End abductions and enforced disappearances, and bring those responsible to justice.',
      'Create a national response system for missing children.',
    ],
    pillar: 'accountability',
    statements: [
      'stop-reprisals-and-abductions',
      'rising-cases-of-missing-children',
      'this-violence-against-citizens-must-stop',
      'the-abduction-of-bob-njagi-and-nicholas-oyoo-and-the-crisis-of-human-rights-in-east-africa',
    ],
    icon: ShieldAlert,
  },
  {
    id: 'constitution',
    category: 'Constitution',
    problem: 'The Constitution is treated as optional.',
    fix: 'Return to the Constitution.',
    problemBody:
      'Laws that undermine the Constitution are rushed through, media freedom is curtailed, and protected public land such as Karura Forest is put at risk.',
    quote: {
      text: 'The future of this nation does not depend on one individual. It depends on our collective decision to return to the Constitution we gave ourselves.',
      source: 'New Year’s Message to the People of Kenya',
    },
    commitments: [
      'Obey court orders and respect the independence of the Judiciary, Parliament and commissions.',
      'Protect media freedom and the right to protest peacefully.',
      'Defend public land and forests against unlawful allocation.',
    ],
    pillar: 'accountability',
    statements: [
      'the-supremacy-of-the-constitution-is-non-negotiable',
      'the-signing-into-law-several-bills-that-undermine-kenya-s-constitution-and-our-sovereignty',
      'karura-forest-protecting-a-national-treasure',
      'regime-must-restore-broadcast-rights-in-line-with-the-constitution',
    ],
    icon: ScrollText,
  },
  {
    id: 'elections',
    category: 'Elections',
    problem: 'Trust in elections is broken.',
    fix: 'Every vote counted, openly.',
    problemBody:
      'Young people are registering in record numbers, but continuous voter registration has stalled and national tallying remains opaque.',
    quote: {
      text: 'We demand that the IEBC immediately commences the continuous voter registration process and conducts a mass voter registration campaign.',
      source: 'Statement on the Registration of Voters',
    },
    commitments: [
      'Guarantee continuous voter registration and mass registration drives.',
      'Make results transmission and national tallying fully transparent and verifiable.',
      'Protect the independence and funding of the electoral commission.',
    ],
    pillar: 'accountability',
    statements: ['statement-on-the-registration-of-voters', 'nikokadi-let-us-finish-well'],
    icon: Vote,
  },
  {
    id: 'disasters',
    category: 'Disasters & environment',
    problem: 'Foreseeable disasters keep killing.',
    fix: 'Prepare, protect, plan.',
    problemBody:
      'Year after year, Kenyans die in floods that were predicted. Poor planning, blocked waterways and building on riparian land turn heavy rain into tragedy.',
    quote: {
      text: 'Grief must lead to action. Year after year, our people die in floods that were foreseeable.',
      source: 'The Devastating Floods and the Failure of Governance in Kenya',
    },
    commitments: [
      'Build an early-warning and emergency response system that reaches every ward.',
      'Enforce land-use planning and protect riparian land, wetlands and forests.',
      'Invest in drainage, dams and water storage that turn floods into a resource.',
    ],
    pillar: 'economy',
    statements: ['the-devastating-floods-and-the-failure-of-governance-in-kenya', 'karura-forest-protecting-a-national-treasure'],
    icon: CloudRainWind,
  },
  {
    id: 'sovereignty',
    category: 'Sovereignty',
    problem: 'National assets are up for sale.',
    fix: 'Kenya’s wealth belongs to Kenyans.',
    problemBody:
      'Public assets are being privatised, and laws signed that expose land, minerals and ports to outside interests, often with little public scrutiny.',
    quote: {
      text: 'I state this plainly: Kenya’s assets belong to the people. The process must meet the highest standards of legality, transparency, and accountability.',
      source: 'Statement on the Privatisation Bill 2025',
    },
    commitments: [
      'Halt the sale of strategic public assets without public participation and parliamentary approval.',
      'Negotiate trade, health and security agreements openly and in Kenya’s interest.',
      'Build East African integration on good governance and human rights.',
    ],
    pillar: 'pan-africanism',
    statements: [
      'statement-on-privatisation-bill-2025',
      'the-signing-into-law-several-bills-that-undermine-kenya-s-constitution-and-our-sovereignty',
      'statement-on-ebola',
    ],
    icon: Globe,
  },
]

export const issueNumber = (i: number) => String(i + 1).padStart(2, '0')
