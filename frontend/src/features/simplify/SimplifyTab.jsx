import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, HandCoins, PartyPopper, Sparkles } from 'lucide-react'
import { AnimatedNumber, Avatar, Button, Card, EmptyState, Skeleton } from '../../components/ui'
import { getSimplifiedDebts } from '../../api/balancesApi'
import { formatMoney, toNumber } from '../../lib/money'
import { staggerContainer } from '../../lib/motion'
import { ErrorState } from '../balances/BalancesTab'
import SettleModal from '../settle/SettleModal'

/** The fewest payments that clear every debt in the group. */
export default function SimplifyTab({ groupId, group, refreshKey, onDataChanged }) {
  const [payments, setPayments] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    let alive = true
    setError('')
    getSimplifiedDebts(groupId)
      .then((data) => alive && setPayments(data))
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [groupId, refreshKey, attempt])

  if (error)
    return (
      <ErrorState
        title="Could not simplify debts"
        message={error}
        onRetry={() => {
          setPayments(null)
          setAttempt((a) => a + 1)
        }}
      />
    )
  if (!payments) return <SimplifySkeleton />

  if (payments.length === 0) {
    return (
      <EmptyState
        illustration="settled"
        title={
          <span className="inline-flex items-center gap-2">
            <PartyPopper size={22} className="text-brand-500" aria-hidden="true" /> All settled up
          </span>
        }
        description="Nobody owes anybody. Enjoy the rare feeling of a perfectly even group."
      />
    )
  }

  const total = payments.reduce((s, p) => s + toNumber(p.amount), 0)

  return (
    <div className="flex flex-col gap-4">
      <Card animate className="relative overflow-hidden bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-32 w-32 rounded-full bg-accent-500/30 blur-3xl" />
        <div className="relative flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-300">
              <Sparkles size={14} aria-hidden="true" /> Smart settle
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
              {payments.length} {payments.length === 1 ? 'payment settles' : 'payments settle'} everything
            </h3>
          </div>
          <p className="text-sm text-slate-300">
            Moving <AnimatedNumber value={total} className="font-semibold text-white" /> in total
          </p>
        </div>
      </Card>

      <motion.ul variants={staggerContainer(0.07)} initial="hidden" animate="show" className="flex flex-col gap-3">
        {payments.map((p) => (
          <Card as="li" key={`${p.fromId}-${p.toId}`} hover animate="inherit" padding="sm" className="sm:p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <Avatar name={p.fromName} />
                <motion.span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </motion.span>
                <Avatar name={p.toName} />
                <p className="min-w-0 text-sm text-slate-600">
                  <span className="font-semibold text-slate-900">{p.fromName}</span> pays{' '}
                  <span className="font-semibold text-slate-900">{p.toName}</span>
                </p>
              </div>
              <div className="flex items-center justify-between gap-4 sm:justify-end">
                <span className="money font-display text-xl font-extrabold text-debt-500">{formatMoney(p.amount)}</span>
                <Button size="sm" icon={HandCoins} onClick={() => setSelected(p)}>
                  Settle up
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </motion.ul>

      <SettleModal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        groupId={groupId}
        members={group?.members ?? []}
        preset={selected}
        onDataChanged={onDataChanged}
      />
    </div>
  )
}

function SimplifySkeleton() {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Loading payments">
      <Skeleton className="h-28 w-full" rounded="rounded-2xl" />
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="card flex items-center gap-3 p-4 sm:p-5">
          <Skeleton className="h-10 w-10" rounded="rounded-full" />
          <Skeleton className="h-8 w-8" rounded="rounded-full" />
          <Skeleton className="h-10 w-10" rounded="rounded-full" />
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="ml-auto h-6 w-20" />
          <Skeleton className="h-9 w-24" rounded="rounded-xl" />
        </div>
      ))}
    </div>
  )
}
