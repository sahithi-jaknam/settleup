const PALETTES = [
  ['#34D399', '#059669'],
  ['#818CF8', '#4F46E5'],
  ['#F472B6', '#DB2777'],
  ['#FBBF24', '#D97706'],
  ['#38BDF8', '#0284C7'],
  ['#A78BFA', '#7C3AED'],
  ['#FB7185', '#E11D48'],
  ['#2DD4BF', '#0D9488'],
]

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i += 1) {
    h = (h * 31 + str.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/** Stable gradient for a name, so the same member always gets the same colors. */
export function gradientFor(name = '') {
  const [from, to] = PALETTES[hash(name.trim().toLowerCase()) % PALETTES.length]
  return `linear-gradient(135deg, ${from} 0%, ${to} 100%)`
}

/** Up to two initials from a name. */
export function initialsOf(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return '?'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}
