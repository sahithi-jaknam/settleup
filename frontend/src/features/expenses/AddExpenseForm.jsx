import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCheck, FileText, IndianRupee, Users, Wallet, WandSparkles } from 'lucide-react'
import { Button, Card, Input, Select, useToast } from '../../components/ui'
import { createExpense } from '../../api/expensesApi'
import { formatMoney } from '../../lib/money'
import { fadeRise, staggerContainer } from '../../lib/motion'
import SplitTypeControl from './SplitTypeControl'
import ParticipantRow from './ParticipantRow'
import ExpenseSummaryCard from './ExpenseSummaryCard'
import { MAX_AMOUNT_PAISE, computeSplit, evenValues, hundredthsToString, toHundredths } from './splitMath'

const FORM_ID = 'add-expense-form'
const cleanText = (v) => v.trim().replace(/\s+/g, ' ')

function validateDescription(value) {
  const d = cleanText(value)
  if (!d) return 'Description is required'
  if (d.length < 2 || d.length > 80) return 'Description must be 2 to 80 characters'
  return null
}

function validateAmount(raw) {
  if (!raw.trim()) return 'Amount is required'
  const p = toHundredths(raw)
  if (p == null) return 'Enter a number with at most 2 decimals'
  if (p === 0) return 'Amount must be greater than 0'
  if (p > MAX_AMOUNT_PAISE) return 'Amount must be at most ₹1,00,00,000'
  return null
}

/** The add-expense form with a live preview. `group` must have at least one member. */
export default function AddExpenseForm({ group }) {
  const toast = useToast()
  const navigate = useNavigate()
  const members = group.members
  const backTo = `/groups/${group.id}?tab=expenses`

  const [description, setDescription] = useState('')
  const [amountRaw, setAmountRaw] = useState('')
  const [paidById, setPaidById] = useState(String(members[0].id))
  const [type, setType] = useState('EQUAL')
  const [selected, setSelected] = useState(() => new Set(members.map((m) => m.id)))
  // Values are kept per split type, so switching back and forth keeps what was typed.
  const [values, setValues] = useState({ EXACT: {}, PERCENT: {} })
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const amount = validateAmount(amountRaw) ? null : toHundredths(amountRaw)
  const selectedMembers = members.filter((m) => selected.has(m.id))
  const raws = selectedMembers.map((m) => values[type]?.[m.id] ?? '')
  const split = computeSplit(amount, type, raws)

  const descriptionError = validateDescription(description)
  const amountError = validateAmount(amountRaw)
  const canSubmit = !descriptionError && !amountError && split.valid && !submitting
  const showError = (field) => submitted || touched[field]

  const payer = members.find((m) => String(m.id) === paidById)
  const shareFor = new Map(selectedMembers.map((m, i) => [m.id, split.shares[i] ?? null]))
  const errorFor = new Map(selectedMembers.map((m, i) => [m.id, split.rowErrors[i] ?? null]))

  // ---- handlers
  const fillEvenly = (forType = type, ids = selectedMembers.map((m) => m.id)) => {
    const filled = evenValues(forType, amount, ids.length)
    setValues((v) => ({ ...v, [forType]: Object.fromEntries(ids.map((id, i) => [id, filled[i]])) }))
  }

  const changeType = (next) => {
    setType(next)
    if (next === 'EQUAL') return
    // Prefill the first time a mode is used, so the form starts in a valid state.
    const current = values[next] ?? {}
    const empty = selectedMembers.every((m) => !current[m.id])
    if (empty && (next === 'PERCENT' || amount != null)) fillEvenly(next)
  }

  const toggle = (id) =>
    setSelected((s) => {
      const next = new Set(s)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const allSelected = selected.size === members.length
  const toggleAll = () => setSelected(allSelected ? new Set() : new Set(members.map((m) => m.id)))

  const setValue = (id, raw) => setValues((v) => ({ ...v, [type]: { ...v[type], [id]: raw } }))

  const submit = async (e) => {
    e.preventDefault()
    setSubmitted(true)
    if (!canSubmit) return
    const body = {
      description: cleanText(description),
      amount: Number(hundredthsToString(amount)),
      paidById: Number(paidById),
      splitType: type,
      participants: selectedMembers.map((m, i) => ({
        memberId: m.id,
        ...(type === 'EQUAL' ? {} : { value: Number(hundredthsToString(toHundredths(raws[i]))) }),
      })),
    }
    setSubmitting(true)
    try {
      const expense = await createExpense(group.id, body)
      toast.success('Expense added', {
        description: `${expense.description} · ${formatMoney(expense.amount)} split ${expense.splits.length} ${expense.splits.length === 1 ? 'way' : 'ways'}`,
      })
      navigate(backTo)
    } catch (err) {
      setSubmitting(false)
      toast.error('Could not add the expense', { description: err.message })
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8">
      <motion.form
        id={FORM_ID}
        onSubmit={submit}
        noValidate
        variants={staggerContainer(0.08)}
        initial="hidden"
        animate="show"
        className="flex min-w-0 flex-col gap-6"
      >
        {/* Details */}
        <motion.div variants={fadeRise}>
          <Card>
            <SectionTitle icon={FileText} title="Details" subtitle="What was it, and how much did it cost?" />
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Input
                className="sm:col-span-2"
                label="Description"
                required
                placeholder="e.g. Dinner at Toit, Cab to airport"
                value={description}
                maxLength={100}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, description: true }))}
                error={showError('description') ? descriptionError : null}
                disabled={submitting}
              />
              <Input
                label="Amount"
                required
                icon={IndianRupee}
                inputMode="decimal"
                placeholder="0.00"
                value={amountRaw}
                onChange={(e) => setAmountRaw(e.target.value)}
                onBlur={() => setTouched((t) => ({ ...t, amount: true }))}
                error={showError('amount') ? amountError : null}
                inputClassName="money text-base font-semibold"
                disabled={submitting}
              />
              <Select
                label="Paid by"
                required
                icon={Wallet}
                value={paidById}
                onChange={(e) => setPaidById(e.target.value)}
                options={members.map((m) => ({ value: String(m.id), label: m.name }))}
                disabled={submitting}
              />
            </div>
          </Card>
        </motion.div>

        {/* Split */}
        <motion.div variants={fadeRise}>
          <Card>
            <SectionTitle icon={Users} title="Split" subtitle="Choose how to divide it and who shares it." />
            <div className="mt-5">
              <SplitTypeControl value={type} onChange={changeType} disabled={submitting} />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-700">
                Participants <span className="font-normal text-slate-400">· {selected.size} of {members.length}</span>
              </p>
              <div className="flex items-center gap-1">
                {type !== 'EQUAL' && (
                  <Button
                    variant="ghost"
                    size="sm"
                    icon={WandSparkles}
                    onClick={() => fillEvenly()}
                    disabled={submitting || selected.size === 0 || (type === 'EXACT' && amount == null)}
                    title={type === 'EXACT' ? 'Spread the amount evenly' : 'Spread 100% evenly'}
                  >
                    Fill evenly
                  </Button>
                )}
                <Button variant="ghost" size="sm" icon={CheckCheck} onClick={toggleAll} disabled={submitting}>
                  {allSelected ? 'Clear all' : 'Select all'}
                </Button>
              </div>
            </div>

            <ul className="mt-3 space-y-2">
              {members.map((m) => (
                <ParticipantRow
                  key={m.id}
                  member={m}
                  selected={selected.has(m.id)}
                  onToggle={toggle}
                  type={type}
                  value={values[type]?.[m.id] ?? ''}
                  onValue={setValue}
                  share={shareFor.get(m.id) ?? null}
                  error={errorFor.get(m.id) ?? null}
                  showError={submitted}
                  isPayer={String(m.id) === paidById}
                  disabled={submitting}
                />
              ))}
            </ul>
          </Card>
        </motion.div>
      </motion.form>

      <motion.aside
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="min-w-0 lg:sticky lg:top-24"
        aria-label="Expense summary"
      >
        <ExpenseSummaryCard
          formId={FORM_ID}
          description={cleanText(description)}
          amount={amount}
          payer={payer}
          type={type}
          rows={selectedMembers.map((m) => ({ member: m, share: shareFor.get(m.id) ?? null }))}
          split={split}
          canSubmit={canSubmit}
          submitting={submitting}
          cancelTo={backTo}
        />
      </motion.aside>
    </div>
  )
}

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <h2 className="text-base font-bold text-slate-900">{title}</h2>
        <p className="text-sm text-slate-500">{subtitle}</p>
      </div>
    </div>
  )
}
