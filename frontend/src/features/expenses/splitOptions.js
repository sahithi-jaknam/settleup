import { Equal, IndianRupee, Percent } from 'lucide-react'

export const SPLIT_OPTIONS = [
  { id: 'EQUAL', label: 'Equal', icon: Equal, hint: 'Everyone pays the same' },
  { id: 'EXACT', label: 'Exact', icon: IndianRupee, hint: 'Type each amount' },
  { id: 'PERCENT', label: 'Percent', icon: Percent, hint: 'Type each percentage' },
]
