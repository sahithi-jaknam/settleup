import { formatMoney, useCountUp } from '../../lib/money'

/**
 * Counts up to `value` whenever it changes.
 * Formats as INR by default; pass `format` for plain numbers.
 */
export default function AnimatedNumber({ value, format, signed = false, duration, className }) {
  const current = useCountUp(value, { duration })
  const text = format ? format(current) : formatMoney(current, { signed })
  return (
    <span className={className ? `money ${className}` : 'money'} aria-label={format ? format(value) : formatMoney(value, { signed })}>
      {text}
    </span>
  )
}
