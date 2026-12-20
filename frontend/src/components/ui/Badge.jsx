import { cn } from '../../lib/cn'

const tones = {
  neutral: 'bg-slate-100 text-slate-700 ring-slate-200',
  brand: 'bg-brand-50 text-brand-700 ring-brand-200',
  accent: 'bg-accent-50 text-accent-700 ring-accent-200',
  debt: 'bg-debt-50 text-debt-700 ring-debt-200',
  warning: 'bg-amber-50 text-amber-700 ring-amber-200',
  dark: 'bg-white/10 text-white ring-white/15',
}

const dots = {
  neutral: 'bg-slate-400',
  brand: 'bg-brand-500',
  accent: 'bg-accent-500',
  debt: 'bg-debt-500',
  warning: 'bg-amber-500',
  dark: 'bg-brand-400',
}

/** Small status pill. tone: neutral | brand | accent | debt | warning | dark */
export default function Badge({ tone = 'neutral', dot = false, icon: Icon, size = 'sm', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-semibold ring-1 ring-inset',
        size === 'xs' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
        tones[tone] ?? tones.neutral,
        className,
      )}
    >
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', dots[tone] ?? dots.neutral)} aria-hidden="true" />}
      {Icon && <Icon size={12} strokeWidth={2.5} aria-hidden="true" />}
      {children}
    </span>
  )
}
