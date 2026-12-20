/** Helpers shared by the groups feature: validation, cover art and dates. */

export const NAME_MIN = 2
export const NAME_MAX = 40
export const MAX_MEMBERS = 50

/** Same normalisation as the backend: trim and collapse inner spaces. */
export const cleanName = (value = '') => value.trim().replace(/\s+/g, ' ')

/** Returns an error message, or null when the name is valid. */
export function validateName(value, label = 'Name') {
  const name = cleanName(value)
  if (!name) return `${label} is required`
  if (name.length < NAME_MIN || name.length > NAME_MAX) return `${label} must be ${NAME_MIN} to ${NAME_MAX} characters`
  return null
}

/** Validates a member name against the names already chosen (case-insensitive). */
export function validateMemberName(value, existing = []) {
  const error = validateName(value, 'Member name')
  if (error) return error
  const name = cleanName(value).toLowerCase()
  const match = existing.find((n) => n.toLowerCase() === name)
  if (match) return `${match} is already in the list`
  if (existing.length >= MAX_MEMBERS) return `A group can start with at most ${MAX_MEMBERS} members`
  return null
}

// Calm brand-friendly covers. Rose is avoided: in this design system it means "you owe".
const COVERS = [
  ['#10B981', '#047857', '#6366F1'],
  ['#6366F1', '#4338CA', '#10B981'],
  ['#0EA5E9', '#0369A1', '#6366F1'],
  ['#8B5CF6', '#6D28D9', '#0EA5E9'],
  ['#14B8A6', '#0F766E', '#6366F1'],
  ['#F59E0B', '#C2410C', '#8B5CF6'],
  ['#334155', '#111A2E', '#10B981'],
  ['#3B82F6', '#1D4ED8', '#14B8A6'],
]

/** FNV-1a: spreads similar names across the palette much better than a simple rolling hash. */
function hash(str) {
  let h = 0x811c9dc5
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 0x01000193)
  }
  return h >>> 0
}

/** A stable, rich gradient for a group's cover, generated from its name. */
export function coverFor(name = '') {
  const h = hash(name.trim().toLowerCase())
  const [a, b, glow] = COVERS[h % COVERS.length]
  const angle = 110 + (h % 5) * 15
  const gx = 20 + (h % 60)
  return [
    `radial-gradient(120% 90% at ${gx}% 0%, ${glow}55 0%, transparent 55%)`,
    `linear-gradient(${angle}deg, ${a} 0%, ${b} 100%)`,
  ].join(', ')
}

const dateFmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
const relFmt = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })

/** "just now", "5 minutes ago", "yesterday", or "12 Dec 2026" for older dates. */
export function formatCreated(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  const seconds = Math.round((date.getTime() - Date.now()) / 1000)
  const abs = Math.abs(seconds)
  if (abs < 45) return 'just now'
  if (abs < 3600) return relFmt.format(Math.round(seconds / 60), 'minute')
  if (abs < 86400) return relFmt.format(Math.round(seconds / 3600), 'hour')
  if (abs < 7 * 86400) return relFmt.format(Math.round(seconds / 86400), 'day')
  return dateFmt.format(date)
}

export const pluralize = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`
