import { motion } from 'framer-motion'
import { CircleAlert, CircleCheck, CornerDownLeft, Info, Receipt, Sparkles, X } from 'lucide-react'
import { AnimatedNumber, Avatar, Badge, Button, Card } from '../../components/ui'
import { cn } from '../../lib/cn'
import { formatMoney } from '../../lib/money'
import { SPLIT_OPTIONS } from './splitOptions'

const TONES = {
  brand: { box: 'bg-brand-50 text-brand-800 ring-brand-200', bar: 'bg-brand-500', icon: CircleCheck },
  debt: { box: 'bg-debt-50 text-debt-700 ring-debt-200', bar: 'bg-debt-500', icon: CircleAlert },
  neutral: { box: 'bg-slate-50 text-slate-600 ring-slate-200', bar: 'bg-slate-400', icon: Info },
}

/** Status bar: "₹200.00 left to assign" in rose, "Percentages add up to 100%" in emerald. */
export function SplitStatus({ status, progress }) {
  const tone = TONES[status.tone] ?? TONES.neutral
  return (
    <div className={cn('rounded-xl px-3.5 py-3 ring-1 ring-inset transition-colors duration-300', tone.box)} role="status" aria-live="polite">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <tone.icon size={16} className="shrink-0" aria-hidden="true" />
        <span className="money">{status.text}</span>
      </div>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/70">
        <motion.div
          className={cn('h-full rounded-full', tone.bar)}
          initial={false}
          animate={{ width: `${Math.round(progress * 100)}%` }}
          transition={{ type: 'spring', stiffness: 200, damping: 30 }}
        />
      </div>
    </div>
  )
}

/**
 * Sticky live summary: total, payer, split type, per-person shares, who gets money back,
 * the status bar and the submit button (linked to the form by `formId`).
 */
export default function ExpenseSummaryCard({ formId, description, category, amount, payer, type, rows, split, canSubmit, submitting, cancelTo }) {
  const option = SPLIT_OPTIONS.find((o) => o.id === type)
  const payerRow = rows.find((r) => r.member.id === payer?.id)
  const getsBack = amount != null && payer ? amount - (payerRow?.share ?? 0) : null
  const CategoryIcon = description && category ? category.icon : Receipt

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="hero-backdrop relative overflow-hidden px-5 py-5 text-white sm:px-6">
        <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Live summary</p>
            <Badge tone="dark" size="xs" icon={option?.icon}>
              {option?.label} split
            </Badge>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white">
            <AnimatedNumber value={(amount ?? 0) / 100} duration={0.5} />
          </p>
          <p className="mt-1 flex items-center gap-1.5 truncate text-sm text-slate-300">
            <CategoryIcon size={14} className="shrink-0" aria-hidden="true" />
            <span className="truncate">{description || 'Untitled expense'}</span>
            {description && category && <span className="sr-only">, category {category.label}</span>}
          </p>
        </div>
      </div>

      <div className="space-y-4 px-5 py-5 sm:px-6">
        {payer && (
          <div className="flex items-center justify-between gap-3 text-sm">
            <span className="text-slate-500">Paid by</span>
            <span className="flex min-w-0 items-center gap-2 font-semibold text-slate-900">
              <Avatar name={payer.name} size="xs" />
              <span className="truncate">{payer.name}</span>
            </span>
          </div>
        )}

        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Shares · {rows.length} {rows.length === 1 ? 'person' : 'people'}
          </p>
          {rows.length === 0 ? (
            <p className="text-sm text-slate-400">Nobody selected yet.</p>
          ) : (
            <ul className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
              {rows.map(({ member, share }) => (
                <li key={member.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="flex min-w-0 items-center gap-2 text-slate-700">
                    <Avatar name={member.name} size="xs" />
                    <span className="truncate">{member.name}</span>
                  </span>
                  <span className={cn('money font-semibold', share != null ? 'text-slate-900' : 'text-slate-300')}>
                    {share != null ? formatMoney(share / 100) : '—'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {payer && split.valid && getsBack > 0 && (
          <p className="rounded-xl bg-brand-50/60 px-3.5 py-2.5 text-sm text-slate-600 ring-1 ring-inset ring-brand-100">
            <span className="font-semibold text-slate-900">{payer.name}</span> gets back{' '}
            <span className="money font-bold text-brand-700">{formatMoney(getsBack / 100)}</span> from the group.
          </p>
        )}

        <SplitStatus status={split.status} progress={split.progress} />

        <div className="flex flex-col gap-2 pt-1">
          <Button type="submit" form={formId} size="lg" icon={Sparkles} loading={submitting} disabled={!canSubmit} fullWidth>
            {submitting ? 'Saving expense…' : 'Add expense'}
          </Button>
          <Button to={cancelTo} variant="ghost" icon={X} fullWidth>
            Cancel
          </Button>
          <p className="hidden items-center justify-center gap-1.5 text-xs text-slate-400 sm:flex">
            Press
            <kbd className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-slate-500 shadow-[0_1px_0_var(--color-slate-200)]">
              <CornerDownLeft size={11} aria-hidden="true" />
              Enter
            </kbd>
            in any field to save
          </p>
        </div>
      </div>
    </Card>
  )
}
