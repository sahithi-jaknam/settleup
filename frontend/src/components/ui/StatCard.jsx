import { cn } from '../../lib/cn'
import Card from './Card'
import AnimatedNumber from './AnimatedNumber'

const iconTones = {
  brand: 'bg-brand-50 text-brand-600 ring-brand-100',
  accent: 'bg-accent-50 text-accent-600 ring-accent-100',
  debt: 'bg-debt-50 text-debt-600 ring-debt-100',
  neutral: 'bg-slate-100 text-slate-600 ring-slate-200',
}
const trendTones = {
  brand: 'text-brand-600',
  accent: 'text-accent-600',
  debt: 'text-debt-500',
  neutral: 'text-slate-500',
}

/**
 * KPI card: label, animated value, icon and a small trend/caption line.
 * `value` is a number; `money` (default true) formats it as INR.
 * `tone` colors the icon and trend: brand | accent | debt | neutral.
 */
export default function StatCard({
  label,
  value,
  money = true,
  format,
  icon: Icon,
  tone = 'brand',
  trend,
  animate = 'inherit',
  className,
}) {
  const formatter = format ?? (money ? undefined : (v) => Math.round(v).toLocaleString('en-IN'))

  return (
    <Card hover animate={animate} className={cn('relative overflow-hidden', className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        {Icon && (
          <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1', iconTones[tone])}>
            <Icon size={18} aria-hidden="true" />
          </div>
        )}
      </div>
      <p className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[1.75rem]">
        {typeof value === 'number' || typeof value === 'string' ? (
          <AnimatedNumber value={value} format={formatter} />
        ) : (
          value
        )}
      </p>
      {trend && <p className={cn('mt-1.5 text-xs font-medium', trendTones[tone])}>{trend}</p>}
    </Card>
  )
}
