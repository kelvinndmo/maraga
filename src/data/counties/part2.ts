import type { CountyProfile } from './types'

export const part2: CountyProfile[] = [
  {
    name: 'Turkana',
    slug: 'turkana',
    region: 'Rift Valley',
    hq: 'Lodwar',
    tagline: 'Land of the Jade Sea and the open horizon',
    strengths: ['Lake Turkana fisheries', 'Livestock and pastoralism', 'Oil exploration'],
    challenges: [
      'Recurring drought leaves pastoralists without water or pasture',
      'Cattle rustling and cross-border raids make grazing lands unsafe',
      'Long distances to schools and health facilities across a vast county',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Invest in boreholes, water pans and livestock markets so pastoralist families can withstand drought and earn more from their herds',
      },
      {
        pillar: 'accountability',
        text: 'Publish every shilling of oil revenue due to Turkana and guarantee local communities a real say in how it is spent',
      },
      {
        pillar: 'healthcare',
        text: 'Bring mobile clinics and fully staffed health centres within reach of nomadic families across the county',
      },
      {
        pillar: 'pan-africanism',
        text: 'Work with Ethiopia, South Sudan and Uganda to protect Lake Turkana’s waters, secure peaceful borders and open cross-border trade',
      },
    ],
  },
  {
    name: 'West Pokot',
    slug: 'west-pokot',
    region: 'Rift Valley',
    hq: 'Kapenguria',
    tagline: 'From the Cherangani highlands to the Turkwel Gorge',
    strengths: ['Livestock and pastoralism', 'Highland farming', 'Turkwel Gorge hydropower'],
    challenges: [
      'Cattle rustling and banditry put lives and livelihoods at risk',
      'Drought in the lowlands leaves herders without water or pasture',
      'Poor roads cut highland farmers off from markets and services',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Back professional, accountable policing and community peace dialogues to end cattle rustling and banditry',
      },
      {
        pillar: 'economy',
        text: 'Build all-weather roads linking the highlands and lowlands to markets, and support farmers with storage and processing',
      },
      {
        pillar: 'education',
        text: 'Expand low-cost boarding schools and school meals so children in pastoralist areas can stay in class',
      },
      {
        pillar: 'pan-africanism',
        text: 'Work with Uganda on peaceful cross-border grazing, trade and disarmament along the shared frontier',
      },
    ],
  },
  {
    name: 'Samburu',
    slug: 'samburu',
    region: 'Rift Valley',
    hq: 'Maralal',
    tagline: 'Where the Ewaso Ng’iro winds through the rangelands',
    strengths: ['Samburu National Reserve', 'Livestock and pastoralism', 'Community wildlife conservancies'],
    challenges: [
      'Recurring drought drains water points and wipes out herds',
      'Banditry and cattle rustling disrupt grazing, schooling and trade',
      'Long distances to health facilities put mothers and newborns at risk',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build livestock markets, abattoirs and reliable water points so herders earn more and lose less in dry seasons',
      },
      {
        pillar: 'healthcare',
        text: 'Bring maternal care closer to home with staffed health centres, mobile clinics and dependable ambulance services',
      },
      {
        pillar: 'education',
        text: 'Train young people as rangers, guides and hospitality workers so conservation and tourism create local jobs',
      },
      {
        pillar: 'accountability',
        text: 'Guarantee security services that answer to residents and work with local leaders to end banditry',
      },
    ],
  },
  {
    name: 'Trans Nzoia',
    slug: 'trans-nzoia',
    region: 'Rift Valley',
    hq: 'Kitale',
    tagline: 'The breadbasket at the foot of Mount Elgon',
    strengths: ['Maize and seed farming', 'Dairy farming', 'Mount Elgon National Park'],
    challenges: [
      'Low maize prices and costly fertiliser squeeze farmers’ earnings',
      'Poor storage means much of each harvest is lost after it leaves the field',
      'Unresolved land disputes leave many families without secure title',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back maize and dairy farmers with affordable inputs, fair prices, and storage and processing close to the farm',
      },
      {
        pillar: 'economy',
        text: 'Resolve land disputes through a transparent, lawful process and issue secure title to rightful owners',
      },
      {
        pillar: 'education',
        text: 'Expand agricultural and technical training so young people build careers in seed, food processing and farm technology',
      },
      {
        pillar: 'accountability',
        text: 'Publish who receives subsidised fertiliser and seed so support reaches genuine farmers, not middlemen',
      },
    ],
  },
  {
    name: 'Uasin Gishu',
    slug: 'uasin-gishu',
    region: 'Rift Valley',
    hq: 'Eldoret',
    tagline: 'Wheat, maize and the bustling crossroads of Eldoret',
    strengths: ['Maize and wheat farming', 'Eldoret’s industry and trade', 'Universities and athletics'],
    challenges: [
      'Volatile grain prices and cheap imports undercut maize and wheat farmers',
      'Too few jobs for the young graduates leaving Eldoret’s colleges',
      'Fast-growing Eldoret lacks enough affordable housing, water and drainage',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back grain farmers with transparent pricing, timely inputs and import rules that protect local harvests',
      },
      {
        pillar: 'pan-africanism',
        text: 'Grow Eldoret as a trade and logistics hub on the Northern Corridor, opening East African markets to local produce',
      },
      {
        pillar: 'education',
        text: 'Link universities and technical colleges to local industry so graduates become innovators and employers',
      },
      {
        pillar: 'healthcare',
        text: 'Build affordable housing and expand water and drainage to keep pace with Eldoret’s rapid growth',
      },
    ],
  },
  {
    name: 'Elgeyo/Marakwet',
    slug: 'elgeyo-marakwet',
    region: 'Rift Valley',
    hq: 'Iten',
    tagline: 'Where champions train above the Kerio Valley',
    strengths: ['High-altitude athletics training', 'Kerio Valley fruit farming', 'Escarpment adventure tourism'],
    challenges: [
      'Banditry and cattle rustling in the Kerio Valley cost lives and close schools',
      'Landslides and flash floods along the escarpment threaten homes in heavy rains',
      'Fruit farmers lose produce for lack of roads, storage and processing',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Guarantee accountable, well-equipped security in the Kerio Valley so schools stay open and families farm in peace',
      },
      {
        pillar: 'economy',
        text: 'Build roads, cold storage and fruit processing in the Kerio Valley so mango growers sell more and waste less',
      },
      {
        pillar: 'education',
        text: 'Back young athletes with sports academies, coaching and schooling so talent becomes lasting careers',
      },
      {
        pillar: 'economy',
        text: 'Map landslide risk and protect the Cherangani forests and escarpment to keep hillside families safe',
      },
    ],
  },
  {
    name: 'Nandi',
    slug: 'nandi',
    region: 'Rift Valley',
    hq: 'Kapsabet',
    tagline: 'Rolling tea hills on the edge of the escarpment',
    strengths: ['Tea farming', 'Dairy farming', 'Long-distance running heritage'],
    challenges: [
      'Low, delayed payments for tea and milk keep farm families struggling',
      'Middlemen and costly inputs eat into smallholder earnings',
      'Rural roads turn impassable in the rains, stranding tea and milk deliveries',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Back smallholder tea farmers with well-run factories, prompt payment and more processing and packaging at home',
      },
      {
        pillar: 'economy',
        text: 'Strengthen dairy cooperatives with chilling plants and processing so farmers get fair prices for their milk',
      },
      {
        pillar: 'accountability',
        text: 'Require open, audited accounts and fair elections in tea and dairy cooperatives so farmers control their own institutions',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in agro-processing and digital skills for young people in Kapsabet and Nandi Hills',
      },
    ],
  },
  {
    name: 'Baringo',
    slug: 'baringo',
    region: 'Rift Valley',
    hq: 'Kabarnet',
    tagline: 'Hot springs, geysers and the lakes of the Rift',
    strengths: ['Lakes Baringo and Bogoria', 'Livestock and honey', 'Geothermal potential'],
    challenges: [
      'Rising lake waters have flooded homes, schools and farms along the shores',
      'Banditry and cattle rustling leave parts of the county insecure',
      'Invasive mathenge shrubs choke pasture and farmland in the lowlands',
    ],
    plan: [
      {
        pillar: 'healthcare',
        text: 'Resettle families displaced by rising lakes in safe housing, and rebuild schools and clinics on higher ground',
      },
      {
        pillar: 'economy',
        text: 'Clear invasive mathenge, restore pasture and grow honey and livestock value chains in the lowlands',
      },
      {
        pillar: 'accountability',
        text: 'Restore security through accountable, professional policing and dialogue between neighbouring communities',
      },
      {
        pillar: 'economy',
        text: 'Develop Baringo’s geothermal potential with fair, transparent benefit-sharing for host communities',
      },
    ],
  },
  {
    name: 'Laikipia',
    slug: 'laikipia',
    region: 'Rift Valley',
    hq: 'Rumuruti',
    tagline: 'Open plains and wildlife in the shadow of Mount Kenya',
    strengths: ['Wildlife conservancies and tourism', 'Ranching and livestock', 'Horticulture around Nanyuki'],
    challenges: [
      'Drought drives herders onto ranches, sparking conflict and insecurity',
      'Elephants and other wildlife destroy crops and threaten farmers’ lives',
      'Over-abstraction upstream leaves rivers dry for families downstream',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Settle land disputes through a fair, transparent land-use plan that secures pastoralists, ranchers and smallholders',
      },
      {
        pillar: 'economy',
        text: 'Protect the Ewaso Ng’iro and Mount Kenya catchments and enforce fair water-sharing between upstream and downstream users',
      },
      {
        pillar: 'accountability',
        text: 'Guarantee prompt, fair compensation for families who lose crops, livestock or loved ones to wildlife',
      },
      {
        pillar: 'education',
        text: 'Expand technical training in agribusiness, hospitality and conservation so young people share in Laikipia’s growth',
      },
    ],
  },
  {
    name: 'Nakuru',
    slug: 'nakuru',
    region: 'Rift Valley',
    hq: 'Nakuru',
    tagline: 'Flamingo lakes, geothermal steam and fertile farms',
    strengths: ['Olkaria geothermal power', 'Lake Nakuru National Park', 'Flowers and food farming'],
    challenges: [
      'Rising lake levels have flooded homes, farms and roads around the Rift lakes',
      'Waste and sewage from growing towns threaten Lake Nakuru and Lake Naivasha',
      'Many young people in fast-growing towns cannot find steady work',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build modern sewerage and waste management to stop pollution reaching Lake Nakuru and Lake Naivasha',
      },
      {
        pillar: 'economy',
        text: 'Use geothermal power from Olkaria and Menengai to draw in manufacturing and cut energy costs for local businesses',
      },
      {
        pillar: 'healthcare',
        text: 'Build affordable, decent housing in Nakuru and Naivasha so working families are not left in informal settlements',
      },
      {
        pillar: 'education',
        text: 'Expand technical colleges to train young people for jobs in energy, agro-processing and hospitality',
      },
    ],
  },
  {
    name: 'Narok',
    slug: 'narok',
    region: 'Rift Valley',
    hq: 'Narok',
    tagline: 'Gateway to the Mara and its great migration',
    strengths: ['Maasai Mara tourism', 'Wheat and barley farming', 'Mau Forest catchment'],
    challenges: [
      'Loss of Mau Forest threatens the Mara River and the wildlife it sustains',
      'Tourism earnings too rarely reach the families living beside the reserve',
      'Flash floods repeatedly sweep through Narok town in heavy rains',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Publish Maasai Mara revenues and how they are spent, so communities beside the reserve share fairly in the benefits',
      },
      {
        pillar: 'economy',
        text: 'Restore the Mau catchment and protect the Mara River, with local communities as partners in conservation',
      },
      {
        pillar: 'economy',
        text: 'Build proper drainage and flood control for Narok town, and all-weather roads linking farms to markets',
      },
      {
        pillar: 'pan-africanism',
        text: 'Work with Tanzania to protect the shared Mara–Serengeti ecosystem and grow cross-border tourism',
      },
    ],
  },
  {
    name: 'Kajiado',
    slug: 'kajiado',
    region: 'Rift Valley',
    hq: 'Kajiado',
    tagline: 'Beneath Kilimanjaro, at the edge of the capital',
    strengths: ['Amboseli wildlife tourism', 'Soda ash at Magadi', 'Livestock and pastoralism'],
    challenges: [
      'Drought kills livestock and leaves families walking far for water',
      'Land fraud and fake title deeds leave buyers and families without secure ownership',
      'Unplanned sprawl near Nairobi outpaces water, roads and sewerage',
    ],
    plan: [
      {
        pillar: 'accountability',
        text: 'Clean up land registries with open, digitised records to end land fraud and fake title deeds',
      },
      {
        pillar: 'economy',
        text: 'Plan Kitengela, Ongata Rongai and other growing towns with water, roads and sewerage ahead of new building',
      },
      {
        pillar: 'economy',
        text: 'Invest in water pans, boreholes and livestock insurance so herders can withstand drought',
      },
      {
        pillar: 'pan-africanism',
        text: 'Make the Namanga crossing a fast, fair gateway for traders and herders moving between Kenya and Tanzania',
      },
    ],
  },
  {
    name: 'Kericho',
    slug: 'kericho',
    region: 'Rift Valley',
    hq: 'Kericho',
    tagline: 'Emerald tea fields across cool, rain-fed highlands',
    strengths: ['Tea growing and processing', 'Dairy farming', 'Highland forests and rivers'],
    challenges: [
      'Machines replacing tea pluckers have cost many families their livelihoods',
      'Young people find too few jobs beyond the tea estates',
      'Loss of Mau forest cover threatens the rivers and rainfall tea depends on',
    ],
    plan: [
      {
        pillar: 'education',
        text: 'Retrain workers displaced by tea mechanisation in technical, digital and agro-processing skills',
      },
      {
        pillar: 'pan-africanism',
        text: 'Open new African markets for Kericho tea through regional trade deals that reward value-added exports',
      },
      {
        pillar: 'economy',
        text: 'Protect the Mau forest and the rivers that feed Kericho’s tea, farms and homes',
      },
      {
        pillar: 'accountability',
        text: 'Publish how county revenue from tea and other produce is spent, with residents setting ward priorities in public forums',
      },
    ],
  },
  {
    name: 'Bomet',
    slug: 'bomet',
    region: 'Rift Valley',
    hq: 'Bomet',
    tagline: 'Tea, milk and the rivers that feed the Mara',
    strengths: ['Smallholder tea farming', 'Dairy farming', 'Maize and mixed farming'],
    challenges: [
      'Low milk prices and few chilling plants leave dairy farmers short-changed',
      'Many homes still lack clean, piped water close by',
      'Poor feeder roads make it costly to get tea and milk to market',
    ],
    plan: [
      {
        pillar: 'economy',
        text: 'Build cooperative milk chilling and processing plants so Bomet’s dairy farmers earn a fair price',
      },
      {
        pillar: 'economy',
        text: 'Bring clean, piped water closer to homes by protecting the Nyangores catchment and investing in treatment and supply',
      },
      {
        pillar: 'healthcare',
        text: 'Staff and equip local health centres so families get medicines and safe maternity care close to home',
      },
      {
        pillar: 'accountability',
        text: 'Open county road budgets to public scrutiny and participation so feeder roads are built where residents need them',
      },
    ],
  },
]
