import type { CountyProfile } from './types'

export const part3: CountyProfile[] = [
  // Central
  {
    name: 'Nyandarua',
    slug: 'nyandarua',
    region: 'Central',
    hq: 'Ol Kalou',
    tagline: 'Potato and dairy country on the Aberdare highlands',
    strengths: ['Irish potato farming', 'Dairy farming', 'Aberdare highlands'],
    challenges: [
      'Potato farmers lose income to brokers, oversized bags and poor market access',
      'Rural roads turn impassable in the rains, leaving produce stranded on farms',
      'Little local processing means milk and potatoes leave the county as raw produce',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back farmer cooperatives with cold storage and processing so potato and dairy farmers keep more of what their harvest earns',
      },
      {
        pillar: 'accountability',
        text: 'Enforce the law on standard packaging and honest weights so brokers can no longer short-change potato farmers',
      },
      {
        pillar: 'economy',
        text: 'Build and maintain all-weather feeder roads that keep farms connected to markets through the rainy seasons',
      },
      {
        pillar: 'education',
        text: 'Train young people in agribusiness, food processing and farm technology so they can build careers at home',
      },
    ],
  },
  {
    name: 'Nyeri',
    slug: 'nyeri',
    region: 'Central',
    hq: 'Nyeri',
    tagline: 'Highland country between Mount Kenya and the Aberdares',
    strengths: ['Coffee and tea', 'Mount Kenya tourism', 'Aberdare National Park'],
    challenges: [
      'Coffee farmers earn little as cooperatives struggle with debt and mismanagement',
      'Wildlife strays from the forests to destroy crops and threaten lives',
      'Educated young people struggle to find work close to home',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Reform coffee marketing so farmers are paid promptly and fairly for every delivery of cherry',
      },
      {
        pillar: 'accountability',
        text: 'Require open, audited accounts from coffee cooperatives and every public body that handles farmers’ money',
      },
      {
        pillar: 'economy',
        text: 'Protect the Mount Kenya and Aberdare forests, with stronger barriers and fair compensation for wildlife damage',
      },
      {
        pillar: 'education',
        text: 'Grow technical training and digital skills hubs so young people can innovate and find work without leaving Nyeri',
      },
    ],
  },
  {
    name: 'Kirinyaga',
    slug: 'kirinyaga',
    region: 'Central',
    hq: 'Kerugoya',
    tagline: 'Mwea’s rice fields beneath the slopes of Mount Kenya',
    strengths: ['Mwea rice irrigation', 'Tea and coffee', 'Horticulture for export'],
    challenges: [
      'Rice farmers face costly inputs, delayed payments and competition from cheap imports',
      'Shortages and disputes over irrigation water hold back harvests',
      'Young people find few opportunities beyond small-scale farming',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back Mwea rice farmers with affordable inputs, modern milling and storage, and prompt payment for every harvest',
      },
      {
        pillar: 'economy',
        text: 'Expand and maintain irrigation infrastructure, with fair and transparent water allocation for all farmers',
      },
      {
        pillar: 'pan-africanism',
        text: 'Negotiate regional trade terms that shield local rice growers from dumping while opening East African markets',
      },
      {
        pillar: 'education',
        text: 'Train young people in agro-processing, mechanisation and technology so farming becomes a modern career',
      },
    ],
  },
  {
    name: 'Murang’a',
    slug: 'muranga',
    region: 'Central',
    hq: 'Murang’a',
    tagline: 'Fertile ridges whose rivers quench Nairobi’s thirst',
    strengths: ['Tea and coffee', 'Avocados and macadamia', 'Rivers and water catchment'],
    challenges: [
      'Avocado and macadamia growers lose out to brokers and unfair export deals',
      'Communities that supply water to Nairobi lack reliable clean water themselves',
      'Steep slopes suffer landslides and soil erosion during heavy rains',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Support farmer-owned grading, packing and cold storage so avocado and macadamia growers sell directly to export markets',
      },
      {
        pillar: 'economy',
        text: 'Protect the Aberdare catchment and guarantee that the communities around it get clean, reliable piped water',
      },
      {
        pillar: 'education',
        text: 'Expand technical and vocational training so young people can find skilled work in agribusiness and the trades',
      },
      {
        pillar: 'accountability',
        text: 'Publish county budgets and project spending, and put every major decision to genuine public participation',
      },
    ],
  },
  {
    name: 'Kiambu',
    slug: 'kiambu',
    region: 'Central',
    hq: 'Kiambu',
    tagline: 'Coffee estates, tea farms and Nairobi’s busy doorstep',
    strengths: ['Tea and coffee estates', 'Dairy and horticulture', 'Thika industrial hub'],
    challenges: [
      'Prime farmland is being lost to unplanned housing and land subdivision',
      'Rapid urban growth is outpacing water, sewerage and waste services',
      'Young people face unemployment despite nearby industry and the capital',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Enforce land use planning that protects prime coffee and tea land while guiding orderly urban growth',
      },
      {
        pillar: 'economy',
        text: 'Invest in water, sewerage and waste management that keeps pace with Kiambu’s fast-growing towns',
      },
      {
        pillar: 'education',
        text: 'Link technical colleges with industries in Thika, Ruiru and Limuru so young people train for jobs that exist',
      },
      {
        pillar: 'accountability',
        text: 'End land grabbing with clean, digitised land records and firm action against anyone who abuses public office',
      },
    ],
  },

  // Western
  {
    name: 'Kakamega',
    slug: 'kakamega',
    region: 'Western',
    hq: 'Kakamega',
    tagline: 'Rainforest, sugarcane and gold in the heart of Western',
    strengths: ['Kakamega Forest', 'Sugarcane farming', 'Artisanal gold mining'],
    challenges: [
      'Sugarcane farmers suffer from struggling mills, late payments and low prices',
      'Artisanal gold miners work in unsafe pits with little support or fair prices',
      'Kakamega Forest is under pressure from logging and encroachment',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Revive the sugar industry with transparent management of mills and timely, guaranteed payment for cane farmers',
      },
      {
        pillar: 'accountability',
        text: 'Subject mining licences to genuine public participation, with published agreements and a fair share for local people',
      },
      {
        pillar: 'economy',
        text: 'Protect Kakamega Forest and grow eco-tourism that brings jobs and income to the communities around it',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in agro-processing, mining safety and digital skills for young people across the county',
      },
    ],
  },
  {
    name: 'Vihiga',
    slug: 'vihiga',
    region: 'Western',
    hq: 'Mbale',
    tagline: 'Rolling green hills where every acre counts',
    strengths: ['Tea farming', 'Dairy and poultry', 'Fertile hillside farmland'],
    challenges: [
      'Land is divided into ever-smaller plots that can no longer support families',
      'Young people leave for the cities because there are few jobs at home',
      'Tea and dairy farmers earn little without local processing and fair prices',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Support high-value farming on small plots, from dairy to horticulture, with extension services and cooperative markets',
      },
      {
        pillar: 'economy',
        text: 'Back value addition for tea and milk through farmer-owned processing close to the farms',
      },
      {
        pillar: 'education',
        text: 'Bring technical training, digital skills and online work hubs to Vihiga so young people can earn without leaving',
      },
      {
        pillar: 'accountability',
        text: 'Ensure county funds reach the wards, through open budgets, published contracts and real public participation',
      },
    ],
  },
  {
    name: 'Bungoma',
    slug: 'bungoma',
    region: 'Western',
    hq: 'Bungoma',
    tagline: 'Maize fields and waterfalls on the slopes of Mount Elgon',
    strengths: ['Maize and sugarcane', 'Mount Elgon coffee', 'Nabuyole Falls'],
    challenges: [
      'Maize farmers face high input costs, fake fertiliser and unpredictable prices',
      'Struggling sugar mills and lost factory jobs have hit household incomes',
      'Deforestation and soil erosion threaten farms on the Mount Elgon slopes',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Guarantee genuine, affordable fertiliser and fair maize prices through a transparent, well-run strategic reserve',
      },
      {
        pillar: 'economy',
        text: 'Revive local industry, from sugar milling to paper, under professional management accountable to farmers and workers',
      },
      {
        pillar: 'pan-africanism',
        text: 'Ease cross-border trade with Uganda so small traders and farmers can move goods freely, legally and safely',
      },
      {
        pillar: 'education',
        text: 'Expand technical colleges and agricultural training so young people can turn farming and trade into thriving businesses',
      },
    ],
  },
  {
    name: 'Busia',
    slug: 'busia',
    region: 'Western',
    hq: 'Busia',
    tagline: 'Gateway to Uganda on the shores of Lake Victoria',
    strengths: ['Cross-border trade', 'Lake Victoria fishing', 'Cassava and millet'],
    challenges: [
      'Floods along the River Nzoia repeatedly displace families in Budalangi',
      'Long truck queues and red tape at the border slow traders down',
      'Health services struggle to serve a busy, mobile border population',
    ],
    plan: [
      {
        pillar: 'pan-africanism',
        text: 'Work with Uganda and the East African Community to cut delays and red tape at the Busia and Malaba crossings',
      },
      {
        pillar: 'economy',
        text: 'Build lasting flood defences and early warning along the lower Nzoia so Budalangi families can stay safe on their land',
      },
      {
        pillar: 'healthcare',
        text: 'Strengthen health centres along the transport corridor, with round-the-clock care for border towns and mobile workers',
      },
      {
        pillar: 'economy',
        text: 'Support lakeside fishers with cold storage, better landing beaches and protection of fish breeding grounds',
      },
    ],
  },

  // Nyanza
  {
    name: 'Siaya',
    slug: 'siaya',
    region: 'Nyanza',
    hq: 'Siaya',
    tagline: 'Lakeshore villages, islands and the vast Yala Swamp',
    strengths: ['Lake Victoria fishing', 'Yala Swamp wetlands', 'Lake Kanyaboli'],
    challenges: [
      'Fishers face shrinking catches, costly inputs and losses from poor storage',
      'Local communities have little say in how the Yala Swamp is used and protected',
      'Malaria and long distances to clinics burden lakeside and island families',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back fishing cooperatives with cold chains, affordable fish feed and cage-farming support, while protecting breeding grounds',
      },
      {
        pillar: 'accountability',
        text: 'Ensure any use of the Yala Swamp follows public participation, with a fair share of the benefits for local people',
      },
      {
        pillar: 'healthcare',
        text: 'Bring reliable health services to lakeside and island communities, with a focus on malaria and maternal care',
      },
      {
        pillar: 'education',
        text: 'Expand technical training and digital skills so Siaya’s young people can build livelihoods at home',
      },
    ],
  },
  {
    name: 'Kisumu',
    slug: 'kisumu',
    region: 'Nyanza',
    hq: 'Kisumu',
    tagline: 'The lakeside city at the heart of the Winam Gulf',
    strengths: ['Kisumu port and city', 'Winam Gulf fishing', 'Rice and sugarcane'],
    challenges: [
      'Water hyacinth and pollution choke the gulf, hurting fishing and lake transport',
      'Floods on the Kano plains regularly destroy homes and crops',
      'Young people in the city lack jobs despite the port and growing trade',
    ],
    plan: [
      {
        pillar: 'pan-africanism',
        text: 'Develop Kisumu port and lake transport as a regional trade hub linking Kenya with Uganda and Tanzania',
      },
      {
        pillar: 'economy',
        text: 'Clean up the Winam Gulf by tackling water hyacinth and untreated waste, and protect fish stocks for the future',
      },
      {
        pillar: 'economy',
        text: 'Build flood defences and drainage on the Kano plains, and back rice and sugar farmers with reliable irrigation',
      },
      {
        pillar: 'education',
        text: 'Grow technology and innovation hubs so Kisumu’s young people can build businesses, not just seek jobs',
      },
    ],
  },
  {
    name: 'Homa Bay',
    slug: 'homa-bay',
    region: 'Nyanza',
    hq: 'Homa Bay',
    tagline: 'Rusinga, Mfangano and the shining waters of the lake',
    strengths: ['Lake Victoria fishing', 'Ruma National Park', 'Rusinga and Mfangano islands'],
    challenges: [
      'Fishers lose income to declining catches, poor storage and middlemen',
      'Island and lakeside communities lack reliable transport and clean water',
      'Health services are overstretched in remote lakeside and island areas',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Support fishers and fish traders with cold storage, safe landing beaches and fair access to markets',
      },
      {
        pillar: 'economy',
        text: 'Grow tourism around Ruma National Park and the islands with better roads, safe jetties and local enterprise',
      },
      {
        pillar: 'healthcare',
        text: 'Strengthen health centres and outreach so island and lakeside families get quality, affordable care close to home',
      },
      {
        pillar: 'education',
        text: 'Expand vocational training for young people in fisheries, tourism and the wider blue economy',
      },
    ],
  },
  {
    name: 'Migori',
    slug: 'migori',
    region: 'Nyanza',
    hq: 'Migori',
    tagline: 'Gold, tobacco and sugarcane on the road to Tanzania',
    strengths: ['Artisanal gold mining', 'Tobacco and sugarcane', 'Isebania border crossing'],
    challenges: [
      'Artisanal gold miners work in dangerous pits and handle toxic mercury',
      'Sugarcane farmers suffer from struggling mills and delayed payments',
      'Traders at Isebania face delays and costly red tape at the border',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Make artisanal mining safer with training, mercury-free processing and fair, licensed gold buying centres',
      },
      {
        pillar: 'economy',
        text: 'Put sugar mills under professional, accountable management so cane farmers are paid on time and in full',
      },
      {
        pillar: 'pan-africanism',
        text: 'Work with Tanzania to make the Isebania crossing faster and fairer for traders, transporters and travellers',
      },
      {
        pillar: 'education',
        text: 'Keep children in school and out of the mines with bursaries, school meals and technical training for youth',
      },
    ],
  },
  {
    name: 'Kisii',
    slug: 'kisii',
    region: 'Nyanza',
    hq: 'Kisii',
    tagline: 'Soapstone, tea and bananas in the green highlands',
    strengths: ['Tabaka soapstone carving', 'Tea farming', 'Bananas and avocados'],
    challenges: [
      'Land is subdivided into ever-smaller plots as families grow',
      'Soapstone carvers earn little while middlemen and exporters take the profits',
      'Kisii town is congested, with poor drainage and unplanned growth',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Help soapstone artisans reach export markets directly, with design support, branding and fair-trade cooperatives',
      },
      {
        pillar: 'economy',
        text: 'Back tea and banana farmers with farmer-owned value addition, from banana flour to locally packed tea',
      },
      {
        pillar: 'accountability',
        text: 'Plan Kisii town’s growth in the open, with public participation, published budgets and firm planning rules',
      },
      {
        pillar: 'education',
        text: 'Expand technical training and digital work for young people as family farms grow too small to sustain everyone',
      },
    ],
  },
  {
    name: 'Nyamira',
    slug: 'nyamira',
    region: 'Nyanza',
    hq: 'Nyamira',
    tagline: 'Tea-green hills, fertile soils and the Manga Ridge',
    strengths: ['Tea farming', 'Dairy and bananas', 'Manga Ridge'],
    challenges: [
      'Tea farmers wait too long for too little pay from their green leaf',
      'Shrinking family plots can no longer support the next generation',
      'Many young people must leave home to find work',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Reform tea marketing so farmers receive fair, prompt payment and a real voice in how their factories are run',
      },
      {
        pillar: 'education',
        text: 'Give every child a strong start, from well-equipped schools to technical colleges that open doors close to home',
      },
      {
        pillar: 'healthcare',
        text: 'Bring quality care closer to rural families, with staffed and stocked health centres within reach of every village',
      },
      {
        pillar: 'accountability',
        text: 'Make county funds work for the people, with open budgets, published contracts and a real say for every ward',
      },
    ],
  },

  // Nairobi
  {
    name: 'Nairobi City',
    slug: 'nairobi',
    region: 'Nairobi',
    hq: 'Nairobi',
    tagline: 'The Green City in the Sun, and Kenya’s economic heart',
    strengths: ['Finance and technology', 'Regional diplomatic hub', 'Nairobi National Park'],
    challenges: [
      'Families in informal settlements lack decent housing, water and sanitation',
      'Traffic congestion and poor public transport waste hours every day',
      'Young people face high unemployment despite their skills and drive',
    ],
    plan: [
      {
        pillar: 'healthcare',
        text: 'Back decent, affordable housing with secure tenure, and upgrade informal settlements with water, sanitation and power',
      },
      {
        pillar: 'economy',
        text: 'Build reliable mass transit and safe walking and cycling routes to ease congestion and cut the cost of commuting',
      },
      {
        pillar: 'education',
        text: 'Turn Nairobi’s talent into jobs with technical training, digital skills and support for young innovators and creatives',
      },
      {
        pillar: 'accountability',
        text: 'Clean up city services, from water to waste collection, with open contracts and a real say for residents on spending',
      },
    ],
  },
]
