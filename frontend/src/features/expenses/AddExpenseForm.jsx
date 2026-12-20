import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCheck, Equal, Eraser, FileText, IndianRupee, LogOut, PencilLine, Users, Wallet, WandSparkles } from 'lucide-react'
import { Button, Card, Input, Modal, Select, useToast } from '../../components/ui'
import { createExpense } from '../../api/expensesApi'
import { cn } from '../../lib/cn'
import { formatMoney } from '../../lib/money'
import { fadeRise, staggerContainer } from '../../lib/motion'
import SplitTypeControl from './SplitTypeControl'
import ParticipantRow from './ParticipantRow'
import ExpenseSummaryCard from './ExpenseSummaryCard'
import { categoryFor } from './expenseCategory'
import { formatAmountValue, formatOnChange } from './moneyTyping'
import useUnsavedChangesGuard from './useUnsavedChangesGuard'
import { MAX_AMOUNT_PAISE, computeSplit, equalShares, evenValues, hundredthsToString, toHundredths } from './splitMath'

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

/** EXACT values are shown with Indian digit grouping ("12,500.50"); percents stay plain. */
const displayValue = (type, plain) => (type === 'EXACT' ? formatAmountValue(plain) : plain)

/** The add-expense form with a live preview. `group` must have at least one member. */
export default function AddExpenseForm({ group }) {
  const toast = useToast()
  const members = group.members
  const backTo = `/groups/${group.id}?tab=expenses`

  const [description, setDescription] = useState('')
  const [amountRaw, setAmountRaw] = useState('')
  const [paidById, setPaidById] = useState(String(members[0].id))
  const [type, setType] = useState('EQUAL')
  const [selected, setSelected] = useState(() => new Set(members.map((m) => m.id)))
  // Values are kept per split type, so switching back and forth keeps what was typed.
  const [values, setValues] = useState({ EXACT: {}, PERCENT: {} })
  const [valuesEdited, setValuesEdited] = useState(false)
  // Errors appear per field once it has been left (blurred), or everywhere after a submit attempt.
  const [touched, setTouched] = useState({ fields: {}, rows: {} })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const descriptionRef = useRef(null)
  const amountRef = useRef(null)

  const amount = validateAmount(amountRaw) ? null : toHundredths(amountRaw)
  const selectedMembers = members.filter((m) => selected.has(m.id))
  const raws = selectedMembers.map((m) => values[type]?.[m.id] ?? '')
  const split = computeSplit(amount, type, raws)
  const category = categoryFor(description)

  const descriptionError = validateDescription(description)
  const amountError = validateAmount(amountRaw)
  const canSubmit = !descriptionError && !amountError && split.valid && !submitting
  const showField = (name) => submitted || touched.fields[name]
  const touch = (name) => setTouched((t) => ({ ...t, fields: { ...t.fields, [name]: true } }))
  const touchRow = (id) => setTouched((t) => ({ ...t, rows: { ...t.rows, [id]: true } }))

  const payer = members.find((m) => String(m.id) === paidById)
  const shareFor = new Map(selectedMembers.map((m, i) => [m.id, split.shares[i] ?? null]))
  const errorFor = new Map(selectedMembers.map((m, i) => [m.id, split.rowErrors[i] ?? null]))

  // EXACT: what is still unassigned, for "Split the remaining equally".
  const assigned = raws.reduce((sum, r) => sum + (toHundredths(r) ?? 0), 0)
  const remaining = type === 'EXACT' && amount != null ? amount - assigned : null

  const dirty = !submitting && (description.trim() !== '' || amountRaw !== '' || valuesEdited)
  const guard = useUnsavedChangesGuard(dirty)

  // ---- handlers
  const fillEvenly = (forType = type, ids = selectedMembers.map((m) => m.id)) => {
    const filled = evenValues(forType, amount, ids.length)
    setValues((v) => ({ ...v, [forType]: Object.fromEntries(ids.map((id, i) => [id, displayValue(forType, filled[i])])) }))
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
  const selectAll = () => setSelected(new Set(members.map((m) => m.id)))
  const clearAll = () => setSelected(new Set())

  const splitEquallyAmongEveryone = () => {
    selectAll()
    setType('EQUAL')
  }
  const everyoneEqual = allSelected && type === 'EQUAL'

  /** Shares what is left of the amount between the people without an amount yet (or everyone). */
  const splitRemaining = () => {
    if (!(remaining > 0) || selectedMembers.length === 0) return
    const empty = selectedMembers.filter((m, i) => !toHundredths(raws[i]))
    const targets = empty.length > 0 ? empty : selectedMembers
    const extra = equalShares(remaining, targets.length)
    setValues((v) => {
      const exact = { ...v.EXACT }
      targets.forEach((m, i) => {
        const current = toHundredths(exact[m.id] ?? '') ?? 0
        exact[m.id] = formatAmountValue(hundredthsToString(current + extra[i]))
      })
      return { ...v, EXACT: exact }
    })
    setValuesEdited(true)
  }

  const setValue = (id, raw) => {
    setValues((v) => ({ ...v, [type]: { ...v[type], [id]: raw } }))
    setValuesEdited(true)
  }

  /** Moves focus to the first thing that stops the form from being saved. */
  const focusFirstProblem = () => {
    if (descriptionError) return descriptionRef.current?.focus()
    if (amountError) return amountRef.current?.focus()
    if (selectedMembers.length === 0) return document.getElementById(`participant-${members[0].id}-check`)?.focus()
    if (type === 'EXACT' || type === 'PERCENT') {
      const index = split.rowErrors.findIndex(Boolean)
      const target = selectedMembers[index === -1 ? 0 : index]
      document.getElementById(`participant-${target.id}`)?.focus()
    }
  }

  const submit = async (e) => {
    e?.preventDefault()
    if (submitting) return
    setSubmitted(true)
    if (!canSubmit) {
      focusFirstProblem()
      return
    }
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
      guard.leave(backTo)
    } catch (err) {
      setSubmitting(false)
      toast.error('Could not add the expense', { description: err.message })
    }
  }

  /** Enter in any text field saves the expense, or points at what is missing. */
  const onKeyDown = (e) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
    if (e.target.tagName !== 'INPUT' || e.target.type === 'checkbox') return
    e.preventDefault()
    submit()
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-8">
      <motion.form
        id={FORM_ID}
        onSubmit={submit}
        onKeyDown={onKeyDown}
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
                ref={descriptionRef}
                className="sm:col-span-2"
                label="Description"
                required
                autoComplete="off"
                placeholder="e.g. Dinner at Toit, Cab to airport"
                value={description}
                maxLength={100}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => touch('description')}
                error={showField('description') ? descriptionError : null}
                hint={<CategoryHint category={category} hasText={description.trim() !== ''} />}
                disabled={submitting}
              />
              <Input
                ref={amountRef}
                label="Amount"
                required
                icon={IndianRupee}
                inputMode="decimal"
                autoComplete="off"
                placeholder="0.00"
                value={amountRaw}
                onChange={formatOnChange(setAmountRaw)}
                onBlur={() => touch('amount')}
                error={showField('amount') ? amountError : null}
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

            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Split shortcuts">
              <Button
                variant="secondary"
                size="sm"
                icon={Equal}
                onClick={splitEquallyAmongEveryone}
                disabled={submitting || everyoneEqual}
                title="Select everyone and split the amount equally"
              >
                Split equally among everyone
              </Button>
              {type === 'EXACT' && (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={PencilLine}
                  onClick={splitRemaining}
                  disabled={submitting || selected.size === 0 || !(remaining > 0)}
                  title="Share what is left between the people without an amount yet"
                >
                  <span>
                    Split the remaining{' '}
                    {remaining > 0 && <span className="hidden sm:inline">{formatMoney(remaining / 100)} </span>}
                    equally
                  </span>
                </Button>
              )}
              {type !== 'EQUAL' && (
                <Button
                  variant="ghost"
                  size="sm"
                  icon={WandSparkles}
                  onClick={() => {
                    fillEvenly()
                    setValuesEdited(true)
                  }}
                  disabled={submitting || selected.size === 0 || (type === 'EXACT' && amount == null)}
                  title={type === 'EXACT' ? 'Replace every amount with an even split' : 'Spread 100% evenly'}
                >
                  {type === 'EXACT' ? 'Reset to even' : 'Fill evenly'}
                </Button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm font-medium text-slate-700" id="participants-label">
                Participants <span className="font-normal text-slate-400">· {selected.size} of {members.length}</span>
              </p>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="sm" icon={CheckCheck} onClick={selectAll} disabled={submitting || allSelected}>
                  Select all
                </Button>
                <Button variant="ghost" size="sm" icon={Eraser} onClick={clearAll} disabled={submitting || selected.size === 0}>
                  Clear
                </Button>
              </div>
            </div>

            <ul className="mt-3 space-y-2" aria-labelledby="participants-label">
              {members.map((m) => (
                <ParticipantRow
                  key={m.id}
                  member={m}
                  selected={selected.has(m.id)}
                  onToggle={toggle}
                  type={type}
                  value={values[type]?.[m.id] ?? ''}
                  onValue={setValue}
                  onTouch={touchRow}
                  share={shareFor.get(m.id) ?? null}
                  error={errorFor.get(m.id) ?? null}
                  showError={submitted || Boolean(touched.rows[m.id])}
                  isPayer={String(m.id) === paidById}
                  disabled={submitting}
                />
              ))}
            </ul>
            <AnimatePresence initial={false}>
              {submitted && selected.size === 0 && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden text-xs font-medium text-debt-600"
                >
                  <span className="block pt-2">Pick at least one person to split with.</span>
                </motion.p>
              )}
            </AnimatePresence>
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
          category={category}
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

      <Modal
        open={guard.prompt}
        onClose={guard.cancel}
        size="sm"
        icon={LogOut}
        title="Discard this expense?"
        description="You have unsaved changes. If you leave now, what you typed will be lost."
        footer={
          <>
            <Button variant="secondary" onClick={guard.cancel}>
              Keep editing
            </Button>
            <Button variant="danger" onClick={guard.confirm}>
              Discard
            </Button>
          </>
        }
      />
    </div>
  )
}

/** "Auto category: Food & drinks", updated as the description is typed. */
function CategoryHint({ category, hasText }) {
  const Icon = category.icon
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <span className="text-slate-500">{hasText ? 'Category:' : 'The category is picked from the description.'}</span>
      <AnimatePresence mode="popLayout" initial={false}>
        {hasText && (
          <motion.span
            key={category.id}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className={cn('inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1', category.tone)}
          >
            <Icon size={12} aria-hidden="true" />
            {category.label}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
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
