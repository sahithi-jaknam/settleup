import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Clock, Plus } from 'lucide-react'
import { Avatar, Button, Card, EmptyState, SkeletonCard } from '../../components/ui'
import { getSettlements } from '../../api/settlementsApi'
import { formatMoney } from '../../lib/money'
import { fadeRise, staggerContainer } from '../../lib/motion'
import { ErrorState } from '../balances/BalancesTab'
import SettleModal from './SettleModal'

const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
const STEPS = [
  [60, 'second'],
  [60, 'minute'],
  [24, 'hour'],
  [7, 'day'],
  [4.35, 'week'],
  [12, 'month'],
  [Infinity, 'year'],
]

function relativeTime(iso) {
  let diff = (new Date(iso).getTime() - Date.now()) / 1000
  if (!Number.isFinite(diff)) return ''
  if (Math.abs(diff) < 45) return 'just now'
  for (const [size, unit] of STEPS) {
    if (Math.abs(diff) < size) return rtf.format(Math.round(diff), unit)
    diff /= size
  }
  return ''
}

/** Settlement history plus a free-form "Record payment" action. */
export default function SettleTab({ groupId, group, refreshKey, onDataChanged }) {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let alive = true
    setError('')
    getSettlements(groupId)
      .then(
        (data) =>
          alive && setItems([...data].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt) || b.id - a.id)),
      )
      .catch((err) => alive && setError(err.message))
    return () => {
      alive = false
    }
  }, [groupId, refreshKey, attempt])

  const canRecord = (group?.members?.length ?? 0) >= 2

  let body
  if (error) {
    body = (
      <ErrorState
        title="Could not load payments"
        message={error}
        onRetry={() => {
          setItems(null)
          setAttempt((a) => a + 1)
        }}
      />
    )
  } else if (!items) {
    body = <SkeletonCard rows={4} />
  } else if (items.length === 0) {
    body = (
      <EmptyState
        illustration="settled"
        title="No payments yet"
        description="When someone pays a friend back, record it here and the balances update instantly."
        action={
          canRecord && (
            <Button icon={Plus} onClick={() => setOpen(true)}>
              Record payment
            </Button>
          )
        }
      />
    )
  } else {
    body = (
      <Card animate padding="none" className="overflow-hidden">
        <motion.ul variants={staggerContainer(0.05)} initial="hidden" animate="show" className="divide-y divide-slate-100">
          {items.map((s) => (
            <motion.li
              key={s.id}
              variants={fadeRise}
              className="flex items-center gap-3 px-4 py-4 transition-colors hover:bg-slate-50/70 sm:px-6"
            >
              <div className="flex shrink-0 items-center -space-x-2">
                <Avatar name={s.fromName} ring />
                <Avatar name={s.toName} ring />
              </div>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-slate-900">
                  <span className="truncate">{s.fromName}</span>
                  <ArrowRight size={14} className="text-slate-400" aria-label="paid" />
                  <span className="truncate">{s.toName}</span>
                </p>
                <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-500" title={new Date(s.createdAt).toLocaleString()}>
                  <Clock size={12} aria-hidden="true" /> {relativeTime(s.createdAt)}
                </p>
              </div>
              <span className="money font-display text-base font-bold text-brand-600 sm:text-lg">{formatMoney(s.amount)}</span>
            </motion.li>
          ))}
        </motion.ul>
      </Card>
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-bold text-slate-900">Payment history</h3>
          <p className="text-sm text-slate-500">Every repayment recorded in this group, newest first.</p>
        </div>
        <Button
          icon={Plus}
          onClick={() => setOpen(true)}
          disabled={!canRecord}
          title={canRecord ? 'Record a payment' : 'Add at least two members first'}
        >
          Record payment
        </Button>
      </div>
      {body}
      <SettleModal
        open={open}
        onClose={() => setOpen(false)}
        groupId={groupId}
        members={group?.members ?? []}
        onDataChanged={onDataChanged}
      />
    </div>
  )
}
