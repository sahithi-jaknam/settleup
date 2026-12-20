import { BedDouble, Clapperboard, Fuel, House, Plane, Receipt, ShoppingBag, ShoppingCart, UtensilsCrossed, Zap } from 'lucide-react'

/**
 * Automatic category from words in the description. Order matters: the first match wins,
 * so "rent" beats "stay" and "fuel" beats "travel". Rose is avoided: it means "you owe".
 */
export const CATEGORIES = [
  { id: 'rent', label: 'Rent', icon: House, tone: 'bg-violet-50 text-violet-600 ring-violet-100', words: ['rent', 'deposit', 'maintenance', 'society'] },
  { id: 'fuel', label: 'Fuel', icon: Fuel, tone: 'bg-orange-50 text-orange-600 ring-orange-100', words: ['fuel', 'petrol', 'diesel', 'cng', 'gas station', 'charging'] },
  { id: 'groceries', label: 'Groceries', icon: ShoppingCart, tone: 'bg-brand-50 text-brand-600 ring-brand-100', words: ['grocer', 'supermarket', 'vegetable', 'veggies', 'fruit', 'milk', 'bigbasket', 'blinkit', 'zepto', 'kirana', 'mart'] },
  { id: 'food', label: 'Food & drinks', icon: UtensilsCrossed, tone: 'bg-amber-50 text-amber-600 ring-amber-100', words: ['dinner', 'lunch', 'breakfast', 'brunch', 'food', 'restaurant', 'pizza', 'burger', 'cafe', 'coffee', 'chai', 'snack', 'meal', 'biryani', 'shack', 'dhaba', 'drinks', 'beer', 'bar', 'swiggy', 'zomato'] },
  { id: 'stay', label: 'Stay', icon: BedDouble, tone: 'bg-indigo-50 text-indigo-600 ring-indigo-100', words: ['hotel', 'stay', 'villa', 'airbnb', 'hostel', 'resort', 'homestay', 'room'] },
  { id: 'travel', label: 'Travel', icon: Plane, tone: 'bg-sky-50 text-sky-600 ring-sky-100', words: ['flight', 'airport', 'plane', 'train', 'bus', 'cab', 'taxi', 'uber', 'ola', 'rapido', 'auto', 'metro', 'scooter', 'bike', 'car rental', 'toll', 'parking', 'ferry', 'trip'] },
  { id: 'movies', label: 'Movies & fun', icon: Clapperboard, tone: 'bg-accent-50 text-accent-600 ring-accent-100', words: ['movie', 'cinema', 'film', 'netflix', 'concert', 'show', 'tickets', 'party', 'club', 'game', 'bowling', 'parasailing'] },
  { id: 'shopping', label: 'Shopping', icon: ShoppingBag, tone: 'bg-pink-50 text-pink-600 ring-pink-100', words: ['shopping', 'clothes', 'shoes', 'amazon', 'flipkart', 'myntra', 'gift', 'mall'] },
  { id: 'utilities', label: 'Bills', icon: Zap, tone: 'bg-yellow-50 text-yellow-600 ring-yellow-100', words: ['electric', 'wifi', 'wi-fi', 'internet', 'broadband', 'bill', 'water', 'recharge'] },
]

export const DEFAULT_CATEGORY = { id: 'general', label: 'General', icon: Receipt, tone: 'bg-slate-100 text-slate-600 ring-slate-200', words: [] }

/** Matches whole words (and word prefixes such as "grocer" in "groceries"). */
export function categoryFor(description = '') {
  const text = ` ${description.toLowerCase()} `
  return (
    CATEGORIES.find((c) => c.words.some((w) => new RegExp(`[^a-z]${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text))) ??
    DEFAULT_CATEGORY
  )
}
