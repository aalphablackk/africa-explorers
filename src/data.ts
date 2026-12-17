export type StateInfo = {
  slug: string
  name: string
  community: string
  code: string
  members: number
  region: string
  description: string
  attractions: string[]
  image?: string
  contentStatus: 'verified-demo' | 'placeholder'
}

export type Destination = {
  slug: string
  name: string
  state: string
  category: string
  image: string
  excerpt: string
  detail: string
  duration: string
  bestTime: string
}

export type Member = {
  name: string
  code: string
  state: string
  occupation: string
  bio: string
  initials: string
  image: string
}

export type Tour = {
  id: string
  title: string
  destination: string
  state: string
  date: string
  duration: string
  cost: number
  status: 'Open' | 'Almost full' | 'Completed'
  image?: string
  description: string
}

export const images = {
  hero: '/images/obudu-highlands.jpg',
  osun: '/images/erin-ijesha-falls.jpg',
  lagos: '/images/lagos-coast.jpg',
  oyo: '/images/oyo-route-placeholder.svg',
  ekiti: '/images/ikogosi-springs.jpg',
}

const stateNames = [
  ['abia', 'Abia', 'Abia Explorers', 'AB', 428, 'South East'],
  ['adamawa', 'Adamawa', 'Adamawa Explorers', 'AD', 287, 'North East'],
  ['akwa-ibom', 'Akwa Ibom', 'Akwa Ibom Explorers', 'AK', 512, 'South South'],
  ['anambra', 'Anambra', 'Anambra Explorers', 'AN', 604, 'South East'],
  ['bauchi', 'Bauchi', 'Bauchi Explorers', 'BA', 241, 'North East'],
  ['bayelsa', 'Bayelsa', 'Bayelsa Explorers', 'BY', 196, 'South South'],
  ['benue', 'Benue', 'Benue Explorers', 'BE', 354, 'North Central'],
  ['borno', 'Borno', 'Borno Explorers', 'BO', 184, 'North East'],
  ['cross-river', 'Cross River', 'Cross River Explorers', 'CR', 566, 'South South'],
  ['delta', 'Delta', 'Delta Explorers', 'DE', 489, 'South South'],
  ['ebonyi', 'Ebonyi', 'Ebonyi Explorers', 'EB', 213, 'South East'],
  ['edo', 'Edo', 'Edo Explorers', 'ED', 538, 'South South'],
  ['ekiti', 'Ekiti', 'Ekiti Explorers', 'EK', 376, 'South West'],
  ['enugu', 'Enugu', 'Enugu Explorers', 'EN', 521, 'South East'],
  ['gombe', 'Gombe', 'Gombe Explorers', 'GO', 198, 'North East'],
  ['imo', 'Imo', 'Imo Explorers', 'IM', 592, 'South East'],
  ['jigawa', 'Jigawa', 'Jigawa Explorers', 'JI', 175, 'North West'],
  ['kaduna', 'Kaduna', 'Kaduna Explorers', 'KD', 431, 'North West'],
  ['kano', 'Kano', 'Kano Explorers', 'KN', 748, 'North West'],
  ['kastina', 'Katsina', 'Katsina Explorers', 'KT', 212, 'North West'],
  ['kebbi', 'Kebbi', 'Kebbi Explorers', 'KB', 139, 'North West'],
  ['kogi', 'Kogi', 'Kogi Explorers', 'KG', 307, 'North Central'],
  ['kwara', 'Kwara', 'Kwara Explorers', 'KW', 389, 'North Central'],
  ['lagos', 'Lagos', 'Lagos Explorers', 'LA', 1204, 'South West'],
  ['nasarawa', 'Nasarawa', 'Nasarawa Explorers', 'NA', 256, 'North Central'],
  ['niger', 'Niger', 'Niger Explorers', 'NI', 295, 'North Central'],
  ['ogun', 'Ogun', 'Ogun Explorers', 'OG', 648, 'South West'],
  ['ondo', 'Ondo', 'Ondo Explorers', 'OD', 433, 'South West'],
  ['osun', 'Osun', 'Osun Explorers', 'OS', 684, 'South West'],
  ['oyo', 'Oyo', 'Oyo Explorers', 'OY', 796, 'South West'],
  ['plateau', 'Plateau', 'Plateau Explorers', 'PL', 463, 'North Central'],
  ['rivers', 'Rivers', 'Rivers Explorers', 'RI', 702, 'South South'],
  ['sokoto', 'Sokoto', 'Sokoto Explorers', 'SO', 168, 'North West'],
  ['taraba', 'Taraba', 'Taraba Explorers', 'TA', 214, 'North East'],
  ['yobe', 'Yobe', 'Yobe Explorers', 'YO', 131, 'North East'],
  ['zamfara', 'Zamfara', 'Zamfara Explorers', 'ZA', 156, 'North West'],
  ['fct', 'FCT Abuja', 'FCT Explorers', 'FC', 921, 'North Central'],
] as const

const imageFor = (slug: string) => {
  if (slug === 'osun') return images.osun
  if (slug === 'oyo') return images.oyo
  if (slug === 'lagos') return images.lagos
  if (slug === 'ekiti') return images.ekiti
  if (slug === 'cross-river') return images.hero
}

const verifiedStateProfiles: Record<string, Pick<StateInfo, 'description' | 'attractions'>> = {
  osun: { description: 'A community for exploring Osun through its sacred groves, Yoruba visual culture, forest trails and the generous rhythm of Osogbo and its surrounding towns.', attractions: ['Erin Ijesha Waterfalls', 'Osun-Osogbo Sacred Grove', 'Nike Art Centre, Osogbo', 'Olumirin trail'] },
  oyo: { description: 'A community for finding the history, food, craft and wide-open landscapes of Oyo — from Ibadan city walks to the old walls and trails of Oyo country.', attractions: ['Old Oyo National Park', 'Mapo Hall', 'Aso Ofi weaving villages', 'Ibadan city trails'] },
  lagos: { description: 'A city-and-coast community for seeing Lagos beyond the rush: heritage streets, island waters, art spaces, conservation trails and long afternoons by the sea.', attractions: ['Tarkwa Bay', 'Lagos Island heritage walk', 'Lekki Conservation Centre', 'Nike Art Gallery'] },
  ekiti: { description: 'A community for slower routes through Ekiti’s forested hills, warm springs, waterfalls and living royal and cultural traditions.', attractions: ['Ikogosi Warm Springs', 'Arinta Waterfall', 'Erio Mountain', 'Ewi’s Palace'] },
  'cross-river': { description: 'A community for highland air, rainforest routes and the rich cultural landscapes of Cross River — a natural starting point for longer adventures.', attractions: ['Obudu Mountain Resort', 'Cross River National Park', 'Kwa Falls', 'Calabar heritage trail'] },
}

export const states: StateInfo[] = stateNames.map(([slug, name, community, code, members, region]) => {
  const profile = verifiedStateProfiles[slug]
  return {
    slug, name, community, code, members, region,
    image: imageFor(slug),
    contentStatus: profile ? 'verified-demo' : 'placeholder',
    description: profile?.description ?? `The ${name} community profile is a demonstration placeholder while state-specific tourism information and photography are being confirmed.`,
    attractions: profile?.attractions ?? [],
  }
})

export const destinations: Destination[] = [
  { slug: 'erin-ijesha-waterfalls', name: 'Erin Ijesha Waterfalls', state: 'Osun', category: 'Waterfalls', image: images.osun, excerpt: 'Six tiers of cool forest water, local stories and a trail worth taking slowly.', detail: 'A layered waterfall experience in the hills of Osun, Erin Ijesha is a place to arrive early, move gently and let the forest set the pace.', duration: 'Full day', bestTime: 'November – March' },
  { slug: 'obudu-mountain-resort', name: 'Obudu Mountain Resort', state: 'Cross River', category: 'Mountains', image: images.hero, excerpt: 'Highland air, winding roads and a dramatic view of Nigeria from above.', detail: 'Obudu is a highland escape built for long views and unhurried mornings. Pair a resort stay with a guided walk through the surrounding landscape.', duration: '3 days', bestTime: 'October – February' },
  { slug: 'tarkwa-bay', name: 'Tarkwa Bay', state: 'Lagos', category: 'Coast & Beach', image: images.lagos, excerpt: 'A pocket of coastline made for salt air, local boats and slow afternoons.', detail: 'Reached by water and tucked away from the city rush, Tarkwa Bay offers an easy reset with a distinctly Lagos rhythm.', duration: 'Half day', bestTime: 'December – April' },
  { slug: 'ikogosi-warm-springs', name: 'Ikogosi Warm Springs', state: 'Ekiti', category: 'Nature', image: images.ekiti, excerpt: 'Where warm and cool streams meet in a green, quiet corner of Ekiti.', detail: 'The springs are a beautiful introduction to Ekiti’s slower side, with forest paths, clear water and a story that has travelled for generations.', duration: '1–2 days', bestTime: 'October – April' },
  { slug: 'old-oyo-national-park', name: 'Old Oyo National Park', state: 'Oyo', category: 'Heritage', image: images.oyo, excerpt: 'Ancient walls, open grassland and the stories of a former Yoruba capital.', detail: 'Old Oyo National Park rewards the traveller who wants both landscape and history, with archaeological sites set inside a broad savannah reserve.', duration: '2 days', bestTime: 'November – February' },
  { slug: 'lekki-conservation-centre', name: 'Lekki Conservation Centre', state: 'Lagos', category: 'Nature', image: images.lagos, excerpt: 'Canopy walks and close encounters with the green edge of Lagos.', detail: 'A calm, accessible way to see the city’s wild side, with boardwalks, mangroves and a canopy walkway above the reserve.', duration: 'Half day', bestTime: 'All year' },
  { slug: 'osun-osogbo-grove', name: 'Osun-Osogbo Sacred Grove', state: 'Osun', category: 'Culture', image: images.osun, excerpt: 'A living cultural landscape shaped by art, ritual and the Osun river.', detail: 'The grove is a UNESCO World Heritage site and one of Nigeria’s most important surviving sacred forests, filled with sculptures and stories.', duration: 'Half day', bestTime: 'August festival season' },
  { slug: 'aso-ofi-trails', name: 'Aso Ofi Trails', state: 'Oyo', category: 'Culture', image: images.oyo, excerpt: 'Meet the makers behind one of Yoruba land’s most recognisable woven traditions.', detail: 'Visit weaving communities, understand the work behind aso ofi and leave with a deeper connection to the people who keep the craft alive.', duration: 'Full day', bestTime: 'All year' },
]

export const members: Member[] = [
  { name: 'John Ogungbe', code: 'OS000001', state: 'Osun', occupation: 'Product Designer', bio: 'Collecting waterfalls, bookshops and the best roadside pepper soup stops.', initials: 'JO', image: images.osun },
  { name: 'Taiwo Abiola', code: 'OS000002', state: 'Osun', occupation: 'Architect', bio: 'Always looking for the story behind a building, a street or a bowl of food.', initials: 'TA', image: images.oyo },
  { name: 'Smith Band', code: 'OS000003', state: 'Osun', occupation: 'Music Producer', bio: 'Soundtracking the road and documenting community festivals along the way.', initials: 'SB', image: images.lagos },
  { name: 'Jerry Light', code: 'OS000004', state: 'Osun', occupation: 'Photographer', bio: 'Chasing quiet light across Nigeria, one weekend trip at a time.', initials: 'JL', image: images.ekiti },
  { name: 'Amina Yusuf', code: 'OS000005', state: 'Osun', occupation: 'Public Health Lead', bio: 'Travels for the people, the food and the chance to learn something new.', initials: 'AY', image: images.hero },
  { name: 'Morenike Adebayo', code: 'OS000006', state: 'Osun', occupation: 'Founder, Studio M', bio: 'Making space for meaningful travel with friends, family and community.', initials: 'MA', image: images.oyo },
]

export const tours: Tour[] = [
  { id: 'tour-01', title: 'Highlands & Hidden Springs', destination: 'Obudu Mountain Resort', state: 'Cross River', date: '14–17 Mar 2027', duration: '3 nights', cost: 285000, status: 'Almost full', image: images.hero, description: 'A slow, highland weekend with mountain views, local food and a sunrise trail.' },
  { id: 'tour-02', title: 'The Osun Waterfall Weekend', destination: 'Erin Ijesha Waterfalls', state: 'Osun', date: '24–25 Apr 2027', duration: '1 night', cost: 98000, status: 'Open', image: images.osun, description: 'Forest air, cool water and the stories of Osun on a guided community escape.' },
  { id: 'tour-03', title: 'Lagos, Layered', destination: 'Lagos Island & Tarkwa Bay', state: 'Lagos', date: '19–20 Jun 2027', duration: '1 night', cost: 120000, status: 'Open', image: images.lagos, description: 'A city-and-coast itinerary for seeing Lagos with fresh eyes.' },
  { id: 'tour-04', title: 'Ekiti in Two Temperatures', destination: 'Ikogosi Warm Springs', state: 'Ekiti', date: '7–8 Aug 2027', duration: '1 night', cost: 87000, status: 'Open', image: images.ekiti, description: 'A quiet nature reset around the springs, hills and hospitality of Ekiti.' },
]

export const savingsGoals = [
  { name: 'Personal Trip', destination: 'Obudu Mountain Resort', target: 350000, saved: 200000, dreamDate: 'March 2027', image: images.hero },
  { name: 'Family Trip', destination: 'Erin Ijesha Waterfalls', target: 250000, saved: 100000, dreamDate: 'April 2027', image: images.osun },
]

export const activity = [
  { label: 'Contribution confirmed', detail: '₦50,000 added to Obudu Mountain Resort', date: '18 Nov 2026', color: 'green' },
  { label: 'Tour interest saved', detail: 'The Osun Waterfall Weekend', date: '03 Nov 2026', color: 'gold' },
  { label: 'Community note', detail: 'December social announced by Osun Explorers', date: '28 Oct 2026', color: 'blue' },
]

export const formatNaira = (amount: number) => `₦${amount.toLocaleString('en-NG')}`
export const getState = (slugOrName?: string) => states.find((state) => state.slug === slugOrName || state.name.toLowerCase() === slugOrName?.toLowerCase())
export const getDestination = (slug?: string) => destinations.find((destination) => destination.slug === slug)
