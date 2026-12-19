import { destinations, images, states, tours } from '../data'

export type MockEvent = {
  id: string
  title: string
  state: string
  date: string
  category: string
  description: string
  image: string
}

export type MockProduct = {
  id: string
  name: string
  state: string
  category: string
  price: string
  description: string
  image: string
}

export type MockTrip = {
  id: string
  title: string
  destination: string
  state: string
  date: string
  status: 'Planning' | 'Request pending' | 'Confirmed'
  budget: string
  travellers: number
  image: string
}

export type MockBooking = {
  id: string
  tour: string
  date: string
  status: 'Draft' | 'Pending review' | 'Confirmed'
  amount: string
  image: string
}

export const mockEvents: MockEvent[] = [
  { id: 'event-01', title: 'Osun stories and studio evening', state: 'Osun', date: '12 Dec 2026', category: 'Community', description: 'A proposed gathering for local stories, food and trip ideas.', image: images.osun },
  { id: 'event-02', title: 'Cross River field notes', state: 'Cross River', date: '20 Jan 2027', category: 'Nature', description: 'A proposed conversation about highland routes and rainforest stewardship.', image: images.hero },
  { id: 'event-03', title: 'Lagos coast open table', state: 'Lagos', date: '08 Feb 2027', category: 'Meet-up', description: 'A proposed coastal meet-up for explorers planning the year ahead.', image: images.lagos },
]

export const mockProducts: MockProduct[] = [
  { id: 'product-01', name: 'Aso Ofi weekend cloth', state: 'Oyo', category: 'Textiles', price: 'Price to be confirmed', description: 'A proposed local-product listing celebrating the makers behind a Yoruba weaving tradition.', image: images.oyo },
  { id: 'product-02', name: 'Osun forest print', state: 'Osun', category: 'Art', price: 'Price to be confirmed', description: 'A proposed print from a future community catalogue of local creative work.', image: images.osun },
  { id: 'product-03', name: 'Cross River trail coffee', state: 'Cross River', category: 'Food & drink', price: 'Price to be confirmed', description: 'A proposed producer feature for a future made-in-state discovery catalogue.', image: images.hero },
]

export const mockTrips: MockTrip[] = [
  { id: 'trip-01', title: 'Waterfall weekend with family', destination: 'Erin Ijesha Waterfalls', state: 'Osun', date: 'April 2027', status: 'Planning', budget: '₦250,000 proposed', travellers: 4, image: images.osun },
  { id: 'trip-02', title: 'Highland reset', destination: 'Obudu Mountain Resort', state: 'Cross River', date: 'March 2027', status: 'Request pending', budget: '₦350,000 proposed', travellers: 1, image: images.hero },
]

export const mockBookings: MockBooking[] = [
  { id: 'booking-01', tour: 'Highlands & Hidden Springs', date: '14–17 Mar 2027', status: 'Pending review', amount: '₦285,000 proposed', image: images.hero },
  { id: 'booking-02', tour: 'The Osun Waterfall Weekend', date: '24–25 Apr 2027', status: 'Draft', amount: '₦98,000 proposed', image: images.osun },
]

export const mockServices = {
  getEvents: () => mockEvents,
  getProducts: () => mockProducts,
  getTrips: () => mockTrips,
  getBookings: () => mockBookings,
  getStates: () => states,
  getDestinations: () => destinations,
  getTours: () => tours,
}
