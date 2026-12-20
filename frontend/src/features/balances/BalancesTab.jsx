import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { AlertTriangle, Receipt, RotateCcw } from 'lucide-react'
import { AmountText, Avatar, Badge, Button, Card, EmptyState, Skeleton } from '../../components/ui'
import { getBalances } from '../../api/balancesApi'
import { formatMoney, moneySign, toNumber } from '../../lib/money'
import { staggerContainer } from '../../lib/motion'

const LABEL = {
  1: { text: 'gets back', tone: 'brand' },
  '-1': { text: 'owes', tone: 'debt' },
  0: { text: 'settled up', tone: 'neutral' },
}

/** Live per-member balances, computed by the backend from expenses and settlements. */
export default function BalancesTab({ groupId, refreshKey }) {
  const [rows, setRows] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let alive = true
    setError('')
    getBalances(groupId)
      .then((data) => alive && setRows([...data].sort((a, b) => toNumber(b.net) - toNumber(a.net))))
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [groupId, refreshKey, attempt])

  const retry = useCallback(() => {
    setRows(null)
    setAttempt((a) => a + 1)
  }, [])

  if (error) return <ErrorState message={error} onRetry={retry} title="Could not load balances" />
  if (!rows) return <BalancesSkeleton />

  const hasActivity = rows.some((r) => toNumber(r.paid) > 0 || toNumber(r.owes) > 0)
  if (rows.length === 0 || !hasActivity) {
    return (
      <EmptyState
        illustration="balances"
        title="Everyone is even, for now"
        description="Balances are calculated live from expenses and settlements. Add an expense to see who is up and who is down."
        action={
          <Button to={`/groups/${groupId}/expenses/new`} icon={Receipt}>
            Add expense
          </Button>
        }
      />
    )
  }

  const maxAbs = Math.max(...rows.map((r) => Math.abs(toNumber(r.net))), 0.01)

  return (
    <motion.ul variants={staggerContainer(0.06)} initial="hidden" animate="show" className="grid gap-3 md:grid-cols-2">
      {rows.map((r) => {
        const sign = moneySign(r.net)
        const label = LABEL[sign]
        const pct = (Math.abs(toNumber(r.net)) / maxAbs) * 50
        return (
          <Card as="li" key={r.memberId} hover animate="inherit" padding="sm" className="sm:p-5">
            <div className="flex items-center gap-3">
              <Avatar name={r.name} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold text-slate-900">{r.name}</p>
                <Badge tone={label.tone} size="xs" dot className="mt-1">
                  {label.text}
                </Badge>
              </div>
              <AmountText value={r.net} size="lg" animate className="font-display font-extrabold" />
            </div>

            {/* Diverging bar: left = owes, right = gets back */}
            <div className="relative mt-4 h-2 overflow-hidden rounded-full bg-slate-100" aria-hidden="true">
              <span className="absolute inset-y-0 left-1/2 w-px bg-slate-300" />
              {sign !== 0 && (
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  className={
                    sign > 0
                      ? 'absolute inset-y-0 left-1/2 rounded-r-full bg-gradient-to-r from-brand-400 to-brand-600'
                      : 'absolute inset-y-0 right-1/2 rounded-l-full bg-gradient-to-l from-debt-400 to-debt-600'
                  }
                />
              )}
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-500">
              <span>
                Paid <span className="money font-semibold text-slate-700">{formatMoney(r.paid)}</span>
              </span>
              <span>
                Share <span className="money font-semibold text-slate-700">{formatMoney(r.owes)}</span>
              </span>
            </div>
          </Card>
        )
      })}
    </motion.ul>
  )
}

function BalancesSkeleton() {
  return (
    <div className="grid gap-3 md:grid-cols-2" role="status" aria-label="Loading balances">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="card p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <Skeleton className="h-10 w-10" rounded="rounded-full" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-3.5 w-28" />
              <Skeleton className="h-4 w-16" rounded="rounded-full" />
            </div>
            <Skeleton className="h-6 w-24" />
          </div>
          <Skeleton className="mt-4 h-2 w-full" rounded="rounded-full" />
          <div className="mt-3 flex justify-between">
            <Skeleton className="h-3 w-20" />
            <Skeleton className="h-3 w-20" />
          </div>
        </div>
      ))}
    </div>
  )
}

/** Shared error card for the money tabs. */
export function ErrorState({ title, message, onRetry }) {
  return (
    <Card animate className="flex flex-col items-center py-10 text-center" role="alert">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-debt-50 text-debt-500 ring-1 ring-debt-100">
        <AlertTriangle size={22} aria-hidden="true" />
      </div>
      <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500">{message}</p>
      <Button variant="secondary" icon={RotateCcw} onClick={onRetry} className="mt-5">
        Retry
      </Button>
    </Card>
  )
}

