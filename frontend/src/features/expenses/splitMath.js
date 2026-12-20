/**
 * Browser-side twin of the backend SplitCalculator, used for the live preview.
 * All maths is done in integer paise (and hundredths of a percent) so there is
 * no floating-point drift: 33.33% is 3333, ₹100.00 is 10000.
 */

export const MAX_AMOUNT_PAISE = 1_000_000_000 // ₹10,000,000.00
export const FULL_PERCENT = 10_000 // 100.00%

const DECIMAL_2 = /^\d{1,8}(\.\d{0,2})?$/

/** "1,234.5" -> 123450. Returns null for anything that is not a number with at most 2 decimals. */
export function toHundredths(raw) {
  if (raw == null) return null
  const s = String(raw).trim().replace(/,/g, '')
  if (!s || !DECIMAL_2.test(s)) return null
  const [whole, frac = ''] = s.split('.')
  return Number(whole) * 100 + Number((frac + '00').slice(0, 2))
}

/** 123450 -> "1234.50" (for prefilling inputs and for the API body). */
export const hundredthsToString = (n) => `${Math.trunc(n / 100)}.${String(Math.abs(n % 100)).padStart(2, '0')}`

export const paiseToRupees = (p) => p / 100

/** 3333 -> "33.33%", 5000 -> "50%". */
export const formatPercent = (bp) => `${hundredthsToString(bp).replace(/\.00$/, '')}%`

/** Rounded down evenly; leftover paise go to the first participant (same as the backend). */
export function equalShares(total, count) {
  const base = Math.floor(total / count)
  const shares = Array(count).fill(base)
  shares[0] += total - base * count
  return shares
}

/** HALF_UP per share, then the first participant absorbs the difference (same as the backend). */
export function percentShares(total, bps) {
  const shares = bps.map((bp) => Math.floor((2 * total * bp + FULL_PERCENT) / (2 * FULL_PERCENT)))
  shares[0] += total - shares.reduce((a, b) => a + b, 0)
  return shares
}

const sum = (list) => list.reduce((a, b) => a + b, 0)

/**
 * Live split state for the form.
 * @param amount  total in paise, or null when the amount field is not valid yet
 * @param type    'EQUAL' | 'EXACT' | 'PERCENT'
 * @param raws    raw input strings of the selected participants, in order
 * @returns {{ shares: (number|null)[], rowErrors: (string|null)[], valid: boolean,
 *            progress: number, status: { tone: 'brand'|'debt'|'neutral', text: string } }}
 */
export function computeSplit(amount, type, raws) {
  const n = raws.length
  const none = { shares: [], rowErrors: [], valid: false, progress: 0 }
  if (n === 0) return { ...none, status: { tone: 'debt', text: 'Pick at least one person to split with' } }

  if (type === 'EQUAL') {
    if (amount == null) {
      return { ...none, shares: Array(n).fill(null), rowErrors: Array(n).fill(null), status: { tone: 'neutral', text: 'Enter an amount to see each share' } }
    }
    const shares = equalShares(amount, n)
    return {
      shares,
      rowErrors: Array(n).fill(null),
      valid: true,
      progress: 1,
      status: { tone: 'brand', text: n === 1 ? 'One person pays the full amount' : `Split equally between ${n} people` },
    }
  }

  const values = raws.map(toHundredths)
  const isPercent = type === 'PERCENT'
  const rowErrors = values.map((v) => {
    if (v == null || v === 0) return isPercent ? 'Enter a percentage' : 'Enter an amount'
    if (isPercent && v > FULL_PERCENT) return 'At most 100%'
    return null
  })
  const rowsOk = rowErrors.every((e) => e == null)
  const assigned = sum(values.map((v) => v ?? 0))

  if (!isPercent) {
    // EXACT: the values are the shares.
    const shares = values.map((v) => v ?? null)
    if (amount == null) {
      return { shares, rowErrors, valid: false, progress: 0, status: { tone: 'neutral', text: 'Enter the total amount first' } }
    }
    const remaining = amount - assigned
    const progress = Math.min(assigned / amount, 1)
    let status
    if (remaining > 0) status = { tone: 'debt', text: `₹${fmt(remaining)} left to assign` }
    else if (remaining < 0) status = { tone: 'debt', text: `₹${fmt(-remaining)} more than the total` }
    else if (!rowsOk) status = { tone: 'debt', text: 'Every selected person needs an amount above ₹0' }
    else status = { tone: 'brand', text: `All ₹${fmt(amount)} assigned` }
    return { shares, rowErrors, valid: remaining === 0 && rowsOk, progress, status }
  }

  // PERCENT
  const left = FULL_PERCENT - assigned
  const progress = Math.min(assigned / FULL_PERCENT, 1)
  let shares
  if (amount != null && rowsOk && left === 0) shares = percentShares(amount, values)
  else shares = values.map((v) => (amount != null && v ? Math.floor((2 * amount * v + FULL_PERCENT) / (2 * FULL_PERCENT)) : null))
  let status
  if (left > 0) status = { tone: 'debt', text: `Percentages add up to ${formatPercent(assigned)} · ${formatPercent(left)} left` }
  else if (left < 0) status = { tone: 'debt', text: `Percentages add up to ${formatPercent(assigned)} · ${formatPercent(-left)} too much` }
  else if (!rowsOk) status = { tone: 'debt', text: 'Every selected person needs a percentage above 0' }
  else status = { tone: 'brand', text: 'Percentages add up to 100%' }
  if (amount == null && left === 0 && rowsOk) status = { tone: 'neutral', text: 'Percentages add up to 100% · enter an amount' }
  return { shares, rowErrors, valid: amount != null && left === 0 && rowsOk, progress, status }
}

/** Evenly spread values to prefill EXACT (from the amount) or PERCENT (from 100%) inputs. */
export function evenValues(type, amount, count) {
  if (count === 0) return []
  const total = type === 'PERCENT' ? FULL_PERCENT : amount
  if (total == null) return Array(count).fill('')
  return equalShares(total, count).map(hundredthsToString)
}

const inr = new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
const fmt = (paise) => inr.format(paise / 100)
