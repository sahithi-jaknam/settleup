import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, RefreshCw, Receipt } from 'lucide-react'
import { AnimatedNumber, Button, EmptyState, useToast } from '../../components/ui'
import { getExpenses } from '../../api/expensesApi'
import { staggerContainer } from '../../lib/motion'
import { toNumber } from '../../lib/money'
import ExpenseCard from './ExpenseCard'
import ExpenseListSkeleton from './ExpenseListSkeleton'

/** Expenses of a group, newest first. Each card expands to show everyone's share. */
export default function ExpensesTab({ groupId }) {
  const toast = useToast()
  const [expenses, setExpenses] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [errorMessage, setErrorMessage] = useState('')
  const [reloadKey, setReloadKey] = useState(0)
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    let alive = true
    getExpenses(groupId)
      .then((data) => {
        if (!alive) return
        setExpenses(data)
        setStatus('ready')
      })
      .catch((err) => {
        if (!alive) return
        setErrorMessage(err.message)
        setStatus('error')
        toast.error('Could not load expenses', { description: err.message })
      })
    return () => {
      alive = false
    }
  }, [groupId, reloadKey, toast])

  const retry = () => {
    setStatus('loading')
    setReloadKey((k) => k + 1)
  }

  const addTo = `/groups/${groupId}/expenses/new`

  if (status === 'loading') return <ExpenseListSkeleton />

  if (status === 'error') {
    return (
      <EmptyState
        illustration="expenses"
        title="We could not load the expenses"
        description={errorMessage}
        action={
          <Button icon={RefreshCw} onClick={retry}>
            Try again
          </Button>
        }
      />
    )
  }

  if (expenses.length === 0) {
    return (
      <EmptyState
        illustration="expenses"
        title="No expenses yet"
        description="Add the first bill and SettleUp will instantly work out who owes whom."
        action={
          <Button to={addTo} icon={Plus} size="lg">
            Add first expense
          </Button>
        }
      />
    )
  }

  // Summed in whole paise so the total is exact.
  const total = expenses.reduce((sum, e) => sum + Math.round(toNumber(e.amount) * 100), 0) / 100

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-sm text-slate-500">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-500 shadow-card ring-1 ring-slate-200">
            <Receipt size={16} aria-hidden="true" />
          </span>
          <span>
            <span className="font-semibold text-slate-900">
              {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'}
            </span>
            {' · '}
            <AnimatedNumber value={total} className="font-semibold text-slate-900" /> total
          </span>
        </p>
        <Button to={addTo} icon={Plus} size="sm" className="self-start sm:self-auto">
          Add expense
        </Button>
      </div>

      <motion.ul variants={staggerContainer(0.06)} initial="hidden" animate="show" className="space-y-3" aria-label="Expenses">
        {expenses.map((expense) => (
          <ExpenseCard
            key={expense.id}
            expense={expense}
            expanded={openId === expense.id}
            onToggle={() => setOpenId((id) => (id === expense.id ? null : expense.id))}
          />
        ))}
      </motion.ul>
    </div>
  )
}
