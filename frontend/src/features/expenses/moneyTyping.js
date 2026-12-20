const grouping = new Intl.NumberFormat('en-IN')

/**
 * Formats a money (or percent) field while the user types, and works out where the caret
 * should go so it does not jump: "123456" -> "1,23,456", "1,234.567" -> "1,234.56".
 * Anything that is not a digit or the first dot is dropped (so pasting "₹1,200" works).
 * @returns {{ value: string, caret: number }}
 */
export function formatTyping(input, caret = input.length, { group = true, maxIntDigits = 8 } = {}) {
  const significantBefore = input.slice(0, caret).replace(/[^\d.]/g, '').length

  let s = input.replace(/[^\d.]/g, '')
  const dot = s.indexOf('.')
  if (dot !== -1) s = s.slice(0, dot + 1) + s.slice(dot + 1).replace(/\./g, '')
  let int = dot === -1 ? s : s.slice(0, dot)
  let frac = dot === -1 ? undefined : s.slice(dot + 1, dot + 3)
  int = int.replace(/^0+(?=\d)/, '').slice(0, maxIntDigits)
  if (int === '' && frac !== undefined) int = '0'

  const intText = int === '' ? '' : group ? grouping.format(Number(int)) : int
  const value = intText + (frac !== undefined ? `.${frac}` : '')

  let pos = 0
  let seen = 0
  while (pos < value.length && seen < significantBefore) {
    if (/[\d.]/.test(value[pos])) seen += 1
    pos += 1
  }
  return { value, caret: Math.min(pos, value.length) }
}

/** Formats a complete value, e.g. "1234.5" -> "1,234.5". */
export const formatAmountValue = (v, opts) => formatTyping(String(v ?? ''), undefined, opts).value

/**
 * An input onChange handler that formats the value as it is typed and puts the caret back
 * where the user was typing (React moves it to the end when it rewrites the value).
 */
export function formatOnChange(onValue, options) {
  return (e) => {
    const el = e.target
    const { value, caret } = formatTyping(el.value, el.selectionStart ?? el.value.length, options)
    onValue(value)
    requestAnimationFrame(() => {
      if (document.activeElement === el) el.setSelectionRange(caret, caret)
    })
  }
}
