import { states } from './data'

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
