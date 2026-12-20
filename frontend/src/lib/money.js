import { useEffect, useRef, useState } from 'react'
import { animate, useReducedMotion } from 'framer-motion'

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

const inrCompact = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 1,
})

/** Parse API money (string or number) into a finite number. */
export function toNumber(value) {
  const n = typeof value === 'string' ? parseFloat(value) : Number(value)
  return Number.isFinite(n) ? n : 0
}

/** Format a value as Indian rupees, e.g. 1234.5 -> "₹1,234.50". */
export function formatMoney(value, { compact = false, signed = false } = {}) {
  const n = toNumber(value)
  const abs = Math.abs(n)
  const body = (compact ? inrCompact : inr).format(abs)
  if (signed) {
    if (n > 0.004) return `+${body}`
    if (n < -0.004) return `−${body}`
    return body
  }
  return n < -0.004 ? `−${body}` : body
}

/** -1, 0 or 1, treating sub-paisa values as zero. */
export function moneySign(value) {
  const n = toNumber(value)
  if (n > 0.004) return 1
  if (n < -0.004) return -1
  return 0
}

/**
 * Animate a number from its previous value to `target`.
 * Jumps straight to the target when the user prefers reduced motion.
 */
export function useCountUp(target, { duration = 0.9 } = {}) {
  const to = toNumber(target)
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)
  const fromRef = useRef(0)

  useEffect(() => {
    if (reduce) {
      fromRef.current = to
      return undefined
    }
    const controls = animate(fromRef.current, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        fromRef.current = v
        setValue(v)
      },
    })
    return () => controls.stop()
  }, [to, duration, reduce])

  return reduce ? to : value
}
