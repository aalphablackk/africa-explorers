import { destinations, states } from './data'

// Editorial seed only, not an exhaustive list or an authority on municipal boundaries.
// FCT entries are towns/districts, not additional states.
const seed: Record<string, string[]> = {
  abia: ['Umuahia', 'Aba', 'Arochukwu'], adamawa: ['Yola', 'Mubi', 'Numan'],
  'akwa-ibom': ['Uyo', 'Eket', 'Ikot Ekpene'], anambra: ['Awka', 'Onitsha', 'Nnewi'],
  bauchi: ['Bauchi', 'Azare', 'Misau'], bayelsa: ['Yenagoa', 'Brass', 'Ogbia'],
  benue: ['Makurdi', 'Gboko', 'Otukpo'], borno: ['Maiduguri', 'Biu', 'Bama'],
  'cross-river': ['Calabar', 'Obudu', 'Ikom'], delta: ['Asaba', 'Warri', 'Sapele'],
  ebonyi: ['Abakaliki', 'Afikpo', 'Onueke'], edo: ['Benin City', 'Auchi', 'Ekpoma'],
  ekiti: ['Ado-Ekiti', 'Ikogosi', 'Ikere-Ekiti'], enugu: ['Enugu', 'Nsukka', 'Awgu'],
  gombe: ['Gombe', 'Kaltungo', 'Billiri'], imo: ['Owerri', 'Orlu', 'Okigwe'],
  jigawa: ['Dutse', 'Hadejia', 'Gumel'], kaduna: ['Kaduna', 'Zaria', 'Kafanchan'],
  kano: ['Kano', 'Wudil', 'Rano'], katsina: ['Katsina', 'Daura', 'Funtua'],
  kebbi: ['Birnin Kebbi', 'Argungu', 'Yauri'], kogi: ['Lokoja', 'Okene', 'Idah'],
  kwara: ['Ilorin', 'Offa', 'Jebba'], lagos: ['Lagos Island', 'Ikeja', 'Lekki', 'Badagry', 'Epe', 'Ikorodu'],
  nasarawa: ['Lafia', 'Keffi', 'Akwanga'], niger: ['Minna', 'Bida', 'Suleja'],
  ogun: ['Abeokuta', 'Ijebu-Ode', 'Sagamu'], ondo: ['Akure', 'Ondo', 'Owo'],
  osun: ['Osogbo', 'Ile-Ife', 'Ilesa', 'Ede', 'Erin-Ijesha'], oyo: ['Ibadan', 'Ogbomoso', 'Oyo', 'Iseyin'],
  plateau: ['Jos', 'Bukuru', 'Pankshin'], rivers: ['Port Harcourt', 'Bonny', 'Ahoada'],
  sokoto: ['Sokoto', 'Tambuwal', 'Gwadabawa'], taraba: ['Jalingo', 'Wukari', 'Gembu'],
  yobe: ['Damaturu', 'Potiskum', 'Gashua'], zamfara: ['Gusau', 'Kaura Namoda', 'Talata Mafara'],
  fct: ['Abuja', 'Gwagwalada', 'Kuje', 'Kubwa', 'Bwari', 'Abaji'],
}
export const slugify = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const towns = states.flatMap(state => (seed[state.slug] ?? []).map(name => ({ name, slug: slugify(name), stateSlug: state.slug })))
export const savingsCategories = ['Private Vacation Account', 'Group Trip Account', 'VIP Love Trip Account', 'VIP Event Trip Account'] as const
export const townsFor = (stateSlug: string) => towns.filter(town => town.stateSlug === stateSlug)
// Only explicit editorial mappings; other town pages show a pending-content state.
export const townDestinations: Record<string, string[]> = {
  'osun/osogbo': ['osun-osogbo-grove'], 'osun/erin-ijesha': ['erin-ijesha-waterfalls'],
  'lagos/lekki': ['lekki-conservation-centre'], 'ekiti/ikogosi': ['ikogosi-warm-springs'],
}

export type Place = { slug: string; name: string; category: string; description: string; source?: string; image?: string }
const additionalPlaces: Record<string, Place[]> = {
  'lagos/lagos-island': [{slug:'freedom-park',name:'Freedom Park Lagos',category:'Heritage & culture',description:'A former colonial prison site now used as a cultural and recreational space on Lagos Island.',source:'https://www.freedomparklagos.com/'}],
  'lagos/lekki': [{slug:'nike-art-gallery',name:'Nike Art Gallery',category:'Art & culture',description:'A gallery for Nigerian art in Lekki. Contact the venue to confirm visiting arrangements.',source:'https://nikeartfoundation.com/contact-ekaabo/'}],
  'oyo/ibadan': [{slug:'university-of-ibadan-zoo',name:'University of Ibadan Zoological Garden',category:'Wildlife & education',description:'A university zoological garden with a focus on wildlife education and conservation. Confirm current visiting arrangements with the zoo.',source:'https://zoogarden.ui.edu.ng/about-us-0'}],
  'fct/abuja': [
    {slug:'millennium-park',name:'Millennium Park',category:'Parks & gardens',description:'A public park in the Maitama area of Abuja, with landscaped outdoor spaces.',source:'https://www.fcta.gov.ng/ova_por/millennium-park-abuja/'},
    {slug:'jabi-lake',name:'Jabi Lake',category:'Nature & recreation',description:'A lake in Abuja featured by Tour Nigeria as a place to explore.',source:'https://tournigeria.gov.ng/abuja/'}
  ],
}
export function placesFor(stateSlug: string, townSlug: string): Place[] {
  const key = stateSlug+'/'+townSlug
  return [
    ...destinations.filter(d => (townDestinations[key] ?? []).includes(d.slug)).map(d=>({slug:d.slug,name:d.name,category:d.category,description:d.detail})),
    ...(additionalPlaces[key] ?? []),
  ]
}
export function destinationPath(slug: string): string {
  const match=Object.entries(townDestinations).find(([,ids])=>ids.includes(slug))
  if(match) return '/explore/'+match[0]+'/'+slug
  const state=states.find(s=>s.name===destinations.find(d=>d.slug===slug)?.state)
  return state?'/explore/'+state.slug:'/explore'
}
