import { useId } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { Avatar, Badge } from '../../components/ui'
import { cn } from '../../lib/cn'
import { fadeRise } from '../../lib/motion'
import { formatMoney, toNumber } from '../../lib/money'
import { formatCreated } from '../groups/groupUtils'
import { SPLIT_OPTIONS } from './splitOptions'
import { categoryFor } from './expenseCategory'

const SPLIT_TONE = { EQUAL: 'brand', EXACT: 'accent', PERCENT: 'neutral' }

/** One expense. The header is a button that expands the card to show every person's share. */
export default function ExpenseCard({ expense, expanded, onToggle }) {
  const panelId = useId()
  const { icon: Icon, tone } = categoryFor(expense.description)
  const split = SPLIT_OPTIONS.find((o) => o.id === expense.splitType)
  const amount = toNumber(expense.amount)

  return (
    <motion.li variants={fadeRise} layout="position" className="list-none">
      <div
        className={cn(
          'card overflow-hidden transition-[box-shadow,border-color] duration-200',
          expanded ? 'border-slate-300 shadow-card-hover' : 'hover:border-slate-300 hover:shadow-card-hover',
        )}
      >
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="flex w-full items-center gap-3 p-4 text-left outline-none focus-visible:bg-slate-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500/40 sm:gap-4 sm:p-5"
        >
          <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1', tone)}>
            <Icon size={20} aria-hidden="true" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold text-slate-900">{expense.description}</span>
            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-500">
              <span className="inline-flex min-w-0 items-center gap-1.5">
                <Avatar name={expense.paidByName} size="xs" />
                <span className="truncate">
                  Paid by <span className="font-medium text-slate-700">{expense.paidByName}</span>
                </span>
              </span>
              <span aria-hidden="true" className="hidden text-slate-300 sm:inline">·</span>
              <time
                dateTime={expense.createdAt}
                title={new Date(expense.createdAt).toLocaleString('en-IN')}
                className="basis-full sm:basis-auto"
              >
                {formatCreated(expense.createdAt)}
              </time>
            </span>
          </span>

          <span className="flex shrink-0 flex-col items-end gap-1.5">
            <span className="money font-display text-base font-bold text-slate-900 sm:text-lg">{formatMoney(amount)}</span>
            <Badge tone={SPLIT_TONE[expense.splitType]} size="xs" icon={split?.icon}>
              {split?.label ?? expense.splitType}
            </Badge>
          </span>

          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 sm:flex"
            aria-hidden="true"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              id={panelId}
              key="shares"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <SharesPanel expense={expense} amount={amount} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  )
}

function SharesPanel({ expense, amount }) {
  const payerShare = toNumber(expense.splits.find((s) => s.memberId === expense.paidById)?.share ?? 0)
  const getsBack = amount - payerShare

  return (
    <div className="border-t border-slate-100 bg-slate-50/60 px-4 pb-4 pt-3 sm:px-5 sm:pb-5">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Split between {expense.splits.length} {expense.splits.length === 1 ? 'person' : 'people'}
      </p>
      <ul className="space-y-2">
        {expense.splits.map((s, i) => {
          const share = toNumber(s.share)
          const isPayer = s.memberId === expense.paidById
          const pct = amount > 0 ? (share / amount) * 100 : 0
          return (
            <motion.li
              key={s.memberId}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.04 * i, duration: 0.25 }}
              className="rounded-xl bg-white px-3 py-2.5 ring-1 ring-slate-200/70"
            >
              <div className="flex items-center gap-3">
                <Avatar name={s.memberName} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 truncate text-sm font-semibold text-slate-900">
                    <span className="truncate">{s.memberName}</span>
                    {isPayer && (
                      <Badge tone="brand" size="xs">
                        Paid
                      </Badge>
                    )}
                  </p>
                  <p className="text-xs text-slate-500">
                    {isPayer ? 'Their own share' : `Owes ${expense.paidByName}`}
                  </p>
                </div>
                <span className="money text-sm font-bold text-slate-900">{formatMoney(share)}</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-100">
                <motion.div
                  className={cn('h-full rounded-full', isPayer ? 'bg-brand-500' : 'bg-accent-400')}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ delay: 0.1 + 0.04 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
            </motion.li>
          )
        })}
      </ul>
      {getsBack > 0.004 && (
        <p className="mt-3 text-sm text-slate-600">
          <span className="font-semibold text-slate-900">{expense.paidByName}</span> gets back{' '}
          <span className="money font-bold text-brand-700">{formatMoney(getsBack)}</span> for this expense.
        </p>
      )}
    </div>
  )
}
