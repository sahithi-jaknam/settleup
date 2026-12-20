import { AnimatePresence, motion } from 'framer-motion'
import { Check, IndianRupee } from 'lucide-react'
import { Avatar, Badge } from '../../components/ui'
import { cn } from '../../lib/cn'
import { fieldBase, fieldState } from '../../lib/field'
import { formatMoney } from '../../lib/money'

/**
 * One member in the participants list: checkbox, avatar, name, and (for EXACT/PERCENT)
 * a value input. Shows the live share preview on the right.
 */
export default function ParticipantRow({ member, selected, onToggle, type, value, onValue, share, error, isPayer, showError, disabled }) {
  const inputId = `participant-${member.id}`
  const needsValue = selected && type !== 'EQUAL'
  const isPercent = type === 'PERCENT'

  return (
    <li
      className={cn(
        'flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border px-3 py-2.5 transition-colors duration-200 sm:flex-nowrap',
        selected ? 'border-slate-200 bg-white' : 'border-dashed border-slate-200 bg-slate-50/60',
      )}
    >
      <label className="flex min-w-[10rem] flex-1 cursor-pointer items-center gap-3">
        <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggle(member.id)}
            disabled={disabled}
            className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-slate-300 bg-white transition-colors checked:border-brand-500 checked:bg-brand-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
          />
          <Check size={14} strokeWidth={3} className="pointer-events-none absolute text-white opacity-0 transition-opacity peer-checked:opacity-100" aria-hidden="true" />
        </span>
        <Avatar name={member.name} size="sm" className={cn('transition-opacity', !selected && 'opacity-50')} />
        <span className="min-w-0">
          <span className={cn('block truncate text-sm font-semibold', selected ? 'text-slate-900' : 'text-slate-500')}>{member.name}</span>
          {isPayer && (
            <Badge tone="brand" size="xs" className="mt-0.5">
              Paid
            </Badge>
          )}
        </span>
      </label>

      <div className="ml-auto flex shrink-0 items-center gap-3">
        <AnimatePresence initial={false}>
          {needsValue && (
            <motion.div
              key={type}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8, transition: { duration: 0.12 } }}
              className="relative w-28"
            >
              {!isPercent && (
                <IndianRupee size={14} className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" aria-hidden="true" />
              )}
              <input
                id={inputId}
                inputMode="decimal"
                autoComplete="off"
                placeholder={isPercent ? '0' : '0.00'}
                value={value}
                onChange={(e) => onValue(member.id, e.target.value)}
                disabled={disabled}
                aria-label={`${member.name}'s ${isPercent ? 'percentage' : 'amount'}`}
                aria-invalid={showError && error ? true : undefined}
                className={cn(
                  fieldBase,
                  fieldState(showError && error),
                  'money h-10 text-right text-sm',
                  isPercent ? 'pl-3 pr-7' : 'pl-7 pr-3',
                )}
              />
              {isPercent && (
                <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">%</span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        <span
          className={cn('money w-24 text-right text-sm font-semibold', selected && share != null ? 'text-slate-900' : 'text-slate-300')}
          aria-live="off"
        >
          {selected && share != null ? formatMoney(share / 100) : '—'}
        </span>
      </div>
    </li>
  )
}
