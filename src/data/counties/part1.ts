import type { CountyProfile } from './types'

// DRAFT COPY: see the note on `CountyProfile` in ./types.ts. Must be reviewed by the campaign.
export const part1: CountyProfile[] = [
  // ── Coast ──────────────────────────────────────────────────────────────────
  {
    name: 'Mombasa',
    slug: 'mombasa',
    region: 'Coast',
    hq: 'Mombasa',
    tagline: 'An ancient port city and Kenya’s gateway to the world',
    strengths: ['Port of Mombasa', 'Beach and heritage tourism', 'Blue economy'],
    challenges: [
      'Too few young people find steady work, despite the port and tourism on their doorstep',
      'Crowded informal settlements lack decent housing, clean water and sanitation',
      'Tourism’s seasonal swings leave hotel and beach workers without reliable income',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Grow port-linked logistics, clearing and ship-repair businesses so more of the port’s value stays in Mombasa',
      },
      {
        pillar: 'economy',
        text: 'Build up the blue economy with modern fish landing sites, cold storage and processing that create local jobs',
      },
      {
        pillar: 'healthcare',
        text: 'Upgrade informal settlements with secure tenure, clean water and sanitation, planned with residents rather than imposed on them',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in maritime trades, logistics and hospitality so young people are ready for the jobs the city creates',
      },
    ],
  },
  {
    name: 'Kwale',
    slug: 'kwale',
    region: 'Coast',
    hq: 'Kwale',
    tagline: 'White-sand beaches, coastal forest and mineral wealth',
    strengths: ['South coast beaches', 'Shimba Hills reserve', 'Mineral sands'],
    challenges: [
      'Dry hinterland villages run short of water for families and livestock',
      'Many families farm land they hold no title to, leaving them open to eviction',
      'Local people see little benefit from the beach hotels and mineral wealth around them',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Resolve historical land injustices through transparent adjudication and titling, so families can farm and invest with confidence',
      },
      {
        pillar: 'accountability',
        text: 'Publish mining and tourism agreements and guarantee host communities a fair, audited share of the benefits',
      },
      {
        pillar: 'economy',
        text: 'Build water pans, boreholes and small-scale irrigation so hinterland farmers can grow food through the dry season',
      },
      {
        pillar: 'education',
        text: 'Expand vocational training in hospitality, marine and technical trades so young people get first call on jobs at home',
      },
    ],
  },
  {
    name: 'Kilifi',
    slug: 'kilifi',
    region: 'Coast',
    hq: 'Kilifi',
    tagline: 'Creeks, coral coast and the ruins of Gede',
    strengths: ['Malindi and Watamu tourism', 'Cashew nuts and coconuts', 'Salt harvesting'],
    challenges: [
      'Cashew and coconut processing that once sustained farmers has largely collapsed',
      'Families without land titles live under the constant threat of eviction',
      'Recurrent drought in the hinterland brings hunger to farming households',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Revive cashew and coconut value chains with local processing, fair prices and strong farmer-owned cooperatives',
      },
      {
        pillar: 'accountability',
        text: 'Clean up land registries and settle long-standing claims openly, so families who have farmed for generations gain secure title',
      },
      {
        pillar: 'healthcare',
        text: 'Staff and equip rural health centres in the hinterland, with maternal and child care close to home',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in tourism, fisheries and agro-processing so young people can build careers at home',
      },
    ],
  },
  {
    name: 'Tana River',
    slug: 'tana-river',
    region: 'Coast',
    hq: 'Hola',
    tagline: 'A great river winding through floodplain, forest and delta',
    strengths: ['Tana delta wetlands', 'Livestock keeping', 'Hola and Bura irrigation'],
    challenges: [
      'Floods and droughts in turn destroy crops, homes and livestock',
      'Competition over land and water fuels recurring clashes between farmers and herders',
      'Poor roads cut villages off from markets and health facilities, especially in the rains',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Put irrigation along the Tana to work for local farmers, with reliable water, inputs and fair access to markets',
      },
      {
        pillar: 'accountability',
        text: 'Settle land and water disputes through fair, community-led processes backed by impartial courts and policing',
      },
      {
        pillar: 'economy',
        text: 'Build all-weather roads and flood defences that keep villages connected to markets and services in the rains',
      },
      {
        pillar: 'healthcare',
        text: 'Bring mobile clinics and outreach to pastoralist families who move with their herds',
      },
    ],
  },
  {
    name: 'Lamu',
    slug: 'lamu',
    region: 'Coast',
    hq: 'Lamu',
    tagline: 'An ancient island town on the edge of the Indian Ocean',
    strengths: ['UNESCO-listed Old Town', 'Fishing and dhow building', 'Lamu deep-sea port'],
    challenges: [
      'Insecurity near the border with Somalia disrupts farming, travel and schooling',
      'Fishers have lost traditional fishing grounds to port construction',
      'Island and remote villages struggle to reach hospitals, secondary schools and clean water',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Restore security through professional, accountable policing that protects residents and respects their rights',
      },
      {
        pillar: 'economy',
        text: 'Compensate fishers who lost fishing grounds to the port fairly and openly, and protect the mangroves and reefs they depend on',
      },
      {
        pillar: 'education',
        text: 'Train young people in maritime, logistics and port trades so they are first in line for the jobs the port creates',
      },
      {
        pillar: 'healthcare',
        text: 'Bring reliable care to the islands with better-equipped facilities and boat ambulances for emergencies',
      },
    ],
  },
  {
    name: 'Taita/Taveta',
    slug: 'taita-taveta',
    region: 'Coast',
    hq: 'Mwatate',
    tagline: 'Tsavo’s plains rising to the misty Taita Hills',
    strengths: ['Tsavo national parks', 'Gemstone mining', 'Hill and irrigated farming'],
    challenges: [
      'Elephants and other wildlife destroy crops and endanger lives near the parks',
      'Small-scale miners sell gemstones cheaply to middlemen and see little of their value',
      'Much land lies in parks, ranches and estates, leaving many families little to farm',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Help small-scale miners form cooperatives, secure licences and sell gemstones at fair prices, with cutting and polishing done locally',
      },
      {
        pillar: 'accountability',
        text: 'Pay wildlife-damage claims promptly and transparently, and invest in barriers and early warning to protect people and crops',
      },
      {
        pillar: 'economy',
        text: 'Resolve historical land injustices and plan land use fairly between farming, ranching and conservation',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in gem cutting, tourism and conservation so young people can build careers at home',
      },
    ],
  },

  // ── North Eastern ──────────────────────────────────────────────────────────
  {
    name: 'Garissa',
    slug: 'garissa',
    region: 'North Eastern',
    hq: 'Garissa',
    tagline: 'Livestock markets on the banks of the Tana',
    strengths: ['Livestock trade', 'Riverbank irrigation farming', 'Solar power'],
    challenges: [
      'Recurring drought leaves pastoralists without water or pasture',
      'Insecurity along the border disrupts trade, schooling and public services',
      'Too few teachers and health workers stay to serve remote communities',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build modern livestock markets, abattoirs and processing so herders earn more from every animal',
      },
      {
        pillar: 'education',
        text: 'Recruit, house and support teachers to stay, and expand mobile and boarding schools for pastoralist children',
      },
      {
        pillar: 'healthcare',
        text: 'Staff and equip health facilities across the county, with outreach that reaches families on the move',
      },
      {
        pillar: 'pan-africanism',
        text: 'Work with neighbouring states for a secure, open border where lawful trade and livestock can move safely',
      },
    ],
  },
  {
    name: 'Wajir',
    slug: 'wajir',
    region: 'North Eastern',
    hq: 'Wajir',
    tagline: 'Open rangelands at the heart of the north-east',
    strengths: ['Camel herding', 'Cross-border livestock trade', 'Gums and resins'],
    challenges: [
      'Drought repeatedly wipes out herds and leaves families dependent on relief food',
      'Long distances and poor roads keep schools, clinics and markets out of reach',
      'Disputes over water and pasture flare into insecurity in dry seasons',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build water pans, boreholes and pasture reserves so herds can survive the dry seasons',
      },
      {
        pillar: 'healthcare',
        text: 'Move from emergency relief to early drought action, with cash support and livestock insurance that arrive in time',
      },
      {
        pillar: 'education',
        text: 'Expand mobile schools, school meals and teacher recruitment so pastoralist children stay in school',
      },
      {
        pillar: 'accountability',
        text: 'Publish county budgets and spending in plain language, with public forums that reach rural and nomadic residents',
      },
    ],
  },
  {
    name: 'Mandera',
    slug: 'mandera',
    region: 'North Eastern',
    hq: 'Mandera',
    tagline: 'Where Kenya meets Ethiopia and Somalia',
    strengths: ['Livestock trade', 'Daua River farming', 'Cross-border commerce'],
    challenges: [
      'Insecurity along the border has driven away teachers, doctors and other workers',
      'Drought and erratic rains destroy livestock and crops, deepening hunger',
      'Distance and poor roads make goods and services costly and slow to arrive',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Make security a right, not a privilege, with well-resourced, accountable policing that works hand in hand with communities',
      },
      {
        pillar: 'pan-africanism',
        text: 'Deepen cooperation with Ethiopia and Somalia on border security, cross-border trade and livestock movement',
      },
      {
        pillar: 'education',
        text: 'Train more local young people as teachers, nurses and doctors so schools and clinics stay open and staffed',
      },
      {
        pillar: 'economy',
        text: 'Build roads that link the county to national markets, and back irrigated farming along the Daua River',
      },
    ],
  },

  // ── Eastern ────────────────────────────────────────────────────────────────
  {
    name: 'Marsabit',
    slug: 'marsabit',
    region: 'Eastern',
    hq: 'Marsabit',
    tagline: 'Desert, mountain forest and the shores of Lake Turkana',
    strengths: ['Lake Turkana wind power', 'Livestock herding', 'Sibiloi and Koobi Fora'],
    challenges: [
      'Conflict over pasture, water and livestock theft costs lives and livelihoods',
      'Repeated drought destroys herds and leaves families facing hunger',
      'Great distances leave many without a nearby school, clinic or clean water',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Back peace-building and fair, impartial justice so disputes over pasture and livestock are settled without violence',
      },
      {
        pillar: 'economy',
        text: 'Guarantee communities hosting wind energy a fair share of local jobs, affordable power and revenue',
      },
      {
        pillar: 'healthcare',
        text: 'Bring mobile clinics, nutrition support and maternal care to families across the drylands',
      },
      {
        pillar: 'pan-africanism',
        text: 'Make the Moyale crossing a busy hub for lawful trade with Ethiopia that creates jobs in the county',
      },
    ],
  },
  {
    name: 'Isiolo',
    slug: 'isiolo',
    region: 'Eastern',
    hq: 'Isiolo',
    tagline: 'Gateway to the north, where highlands meet the drylands',
    strengths: ['Buffalo Springs and Shaba', 'Livestock markets', 'Crossroads of the north'],
    challenges: [
      'Competition for pasture and water sparks insecurity and livestock theft',
      'The Ewaso Ng’iro runs dry in droughts, leaving herders without water',
      'Young people see few jobs despite the county’s place on major trade routes',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Protect the Ewaso Ng’iro with fair water sharing upstream and catchment protection for downstream users',
      },
      {
        pillar: 'accountability',
        text: 'Back local peace committees and impartial policing so disputes over land and pasture are settled by law, not force',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in tourism, conservation and transport so young people share in the county’s growth',
      },
      {
        pillar: 'healthcare',
        text: 'Equip health facilities along the main roads and reach remote settlements with regular outreach services',
      },
    ],
  },
  {
    name: 'Meru',
    slug: 'meru',
    region: 'Eastern',
    hq: 'Meru',
    tagline: 'Fertile slopes on the north-eastern face of Mount Kenya',
    strengths: ['Miraa, tea and coffee', 'Dairy and horticulture', 'Meru National Park'],
    challenges: [
      'Miraa farmers face shrinking export markets and volatile prices',
      'Tea and coffee farmers lose much of their earnings to middlemen and cartels',
      'Drier lowland areas suffer frequent crop failure and water shortages',
    ],
    plan: [
      {
        pillar: 'pan-africanism',
        text: 'Negotiate to reopen and secure export markets for miraa and other produce, in the region and beyond',
      },
      {
        pillar: 'economy',
        text: 'Back farmer-owned cooperatives with open books, local processing and direct sales so tea, coffee and dairy farmers keep more',
      },
      {
        pillar: 'economy',
        text: 'Build water harvesting and irrigation in the drier lowlands so farmers can count on a harvest each season',
      },
      {
        pillar: 'education',
        text: 'Link universities and colleges to agribusiness so young people can process, brand and sell local produce',
      },
    ],
  },
  {
    name: 'Tharaka-Nithi',
    slug: 'tharaka-nithi',
    region: 'Eastern',
    hq: 'Kathwana',
    tagline: 'From Mount Kenya’s forests down to the Tana valley',
    strengths: ['Tea, coffee and macadamia', 'Mount Kenya’s Chogoria route', 'Drought-tolerant grains and pulses'],
    challenges: [
      'The dry lowlands face frequent drought, water shortages and failed harvests',
      'Coffee and macadamia farmers lose much of their earnings to brokers',
      'Poor roads between highlands and lowlands cut farmers off from markets',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build water harvesting and small-scale irrigation for lowland farmers growing sorghum, millet and green grams',
      },
      {
        pillar: 'accountability',
        text: 'Guarantee cooperative members open books, regular audits and a real say in how their produce is sold',
      },
      {
        pillar: 'economy',
        text: 'Upgrade rural roads that connect lowland and highland farms to markets and processing',
      },
      {
        pillar: 'education',
        text: 'Expand technical and agribusiness training so young people can add value to local crops instead of selling them raw',
      },
    ],
  },
  {
    name: 'Embu',
    slug: 'embu',
    region: 'Eastern',
    hq: 'Embu',
    tagline: 'Fertile highlands, dry plains and the dams of the Tana',
    strengths: ['Coffee and tea', 'Tana hydropower dams', 'Muguka farming'],
    challenges: [
      'Muguka farmers face market bans and unstable prices',
      'The dry lowlands go hungry in droughts despite the rivers and dams nearby',
      'Coffee farmers earn too little as cooperatives struggle with debt and mismanagement',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Use water from the Tana and its tributaries to irrigate the dry lowlands, not only to generate power',
      },
      {
        pillar: 'accountability',
        text: 'Resolve inter-county trade disputes, such as bans on muguka, through the Constitution and fair national standards',
      },
      {
        pillar: 'economy',
        text: 'Rebuild coffee cooperatives with honest management, fair and timely payments and direct access to buyers',
      },
      {
        pillar: 'healthcare',
        text: 'Bring health centres within reach of lowland villages, with clean water and nutrition support in dry years',
      },
    ],
  },
  {
    name: 'Kitui',
    slug: 'kitui',
    region: 'Eastern',
    hq: 'Kitui',
    tagline: 'Semi-arid hills, seasonal rivers and the Mui coal basin',
    strengths: ['Livestock and beekeeping', 'Mui coal basin', 'Limestone and minerals'],
    challenges: [
      'Long dry seasons leave families walking far to fetch water',
      'Unregulated sand harvesting is draining rivers and fuelling conflict',
      'Residents fear losing land to coal mining without fair consultation or compensation',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build dams, sand dams and boreholes so households and farms have reliable water through the dry season',
      },
      {
        pillar: 'accountability',
        text: 'Decide the future of the Mui coal basin with residents, guaranteeing genuine consultation, fair compensation and a share of benefits',
      },
      {
        pillar: 'economy',
        text: 'Regulate sand harvesting to protect rivers, with licences and earnings that benefit local communities',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in dryland farming, beekeeping and construction trades for young people',
      },
    ],
  },
  {
    name: 'Machakos',
    slug: 'machakos',
    region: 'Eastern',
    hq: 'Machakos',
    tagline: 'Hills, highways and fruit farms on Nairobi’s doorstep',
    strengths: ['Athi River industries', 'Konza Technopolis', 'Fruit and dryland farming'],
    challenges: [
      'Water shortages hit both fast-growing towns and dry rural areas',
      'Rapid, unplanned growth near Nairobi strains housing, roads and services',
      'The Athi River is heavily polluted by waste from towns and industries',
    ],
    plan: [
      {
        pillar: 'education',
        text: 'Connect technical colleges to Konza and local industry so young people gain the digital and trade skills employers need',
      },
      {
        pillar: 'healthcare',
        text: 'Expand decent, affordable housing in fast-growing towns, planned with water, drainage and transport from the start',
      },
      {
        pillar: 'accountability',
        text: 'Enforce environmental laws without fear or favour to clean up the Athi River and stop illegal dumping',
      },
      {
        pillar: 'economy',
        text: 'Back fruit farmers with water harvesting, cold storage and processing so more value stays in the county',
      },
    ],
  },
  {
    name: 'Makueni',
    slug: 'makueni',
    region: 'Eastern',
    hq: 'Wote',
    tagline: 'Mango orchards and dry hills along the Mombasa road',
    strengths: ['Mangoes and fruit farming', 'Chyulu Hills', 'Green grams and pulses'],
    challenges: [
      'Much of the mango harvest is lost to gluts, pests and too little processing',
      'Erratic rains and drought regularly ruin crops and dry up water sources',
      'Sand harvesting and charcoal burning are degrading rivers and hills',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back mango farmers with cold storage, processing and export links so less of the harvest goes to waste',
      },
      {
        pillar: 'pan-africanism',
        text: 'Open regional and international markets for Kenyan mangoes and pulses through fair trade agreements',
      },
      {
        pillar: 'economy',
        text: 'Build water harvesting and irrigation, and protect rivers and hills from sand harvesting and charcoal burning',
      },
      {
        pillar: 'accountability',
        text: 'Strengthen public participation so residents shape county budgets and can track how every shilling is spent',
      },
    ],
  },
]
