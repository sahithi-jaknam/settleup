import { BedDouble, Car, Plane, Receipt, ShoppingCart, Ticket, UtensilsCrossed, Zap } from 'lucide-react'

/** Picks an icon and tint from words in the description. Rose is avoided: it means "you owe". */
const CATEGORIES = [
  { icon: UtensilsCrossed, tone: 'bg-amber-50 text-amber-600 ring-amber-100', words: ['dinner', 'lunch', 'breakfast', 'brunch', 'food', 'restaurant', 'pizza', 'cafe', 'coffee', 'chai', 'snack', 'meal', 'biryani', 'shack', 'dhaba'] },
  { icon: Plane, tone: 'bg-sky-50 text-sky-600 ring-sky-100', words: ['flight', 'airport', 'plane', 'train', 'bus', 'ticket to'] },
  { icon: Car, tone: 'bg-sky-50 text-sky-600 ring-sky-100', words: ['cab', 'taxi', 'uber', 'ola', 'auto', 'fuel', 'petrol', 'diesel', 'scooter', 'bike', 'car', 'parking', 'toll'] },
  { icon: BedDouble, tone: 'bg-violet-50 text-violet-600 ring-violet-100', words: ['hotel', 'stay', 'villa', 'airbnb', 'hostel', 'resort', 'rent', 'room'] },
  { icon: ShoppingCart, tone: 'bg-brand-50 text-brand-600 ring-brand-100', words: ['grocer', 'shopping', 'market', 'supermarket', 'store', 'mart'] },
  { icon: Zap, tone: 'bg-yellow-50 text-yellow-600 ring-yellow-100', words: ['electric', 'wifi', 'wi-fi', 'internet', 'bill', 'gas', 'water'] },
  { icon: Ticket, tone: 'bg-accent-50 text-accent-600 ring-accent-100', words: ['movie', 'ticket', 'concert', 'party', 'drinks', 'beer', 'club', 'parasailing', 'show', 'game'] },
]

const FALLBACK = { icon: Receipt, tone: 'bg-slate-100 text-slate-600 ring-slate-200' }

export function categoryFor(description = '') {
  const text = description.toLowerCase()
  return CATEGORIES.find((c) => c.words.some((w) => text.includes(w))) ?? FALLBACK
}
