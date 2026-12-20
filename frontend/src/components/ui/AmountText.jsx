import { cn } from '../../lib/cn'
import { formatMoney, moneySign } from '../../lib/money'
import AnimatedNumber from './AnimatedNumber'

const tone = { 1: 'text-brand-600', '-1': 'text-debt-500', 0: 'text-slate-500' }
const sizes = { sm: 'text-sm', md: 'text-base', lg: 'text-xl', xl: 'text-3xl' }

/**
 * Money with meaning: emerald with "+" when positive (owed to you),
 * rose with "−" when negative (you owe), slate when zero (settled).
 */
export default function AmountText({ value, size = 'md', animate = false, signed = true, className }) {
  const sign = moneySign(value)
  const classes = cn('money font-semibold', tone[sign], sizes[size] ?? sizes.md, className)

  if (animate) {
    return <AnimatedNumber value={value} signed={signed} className={classes} />
  }
  return <span className={classes}>{formatMoney(value, { signed })}</span>
}
