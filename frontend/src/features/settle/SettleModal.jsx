import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, ArrowRight, CheckCircle2, HandCoins, IndianRupee } from 'lucide-react'
import { Avatar, Button, Input, Modal, Select, useToast } from '../../components/ui'
import { createSettlement } from '../../api/settlementsApi'
import { formatMoney } from '../../lib/money'

const AMOUNT_RE = /^\d+(\.\d{1,2})?$/

/**
 * Record a payment between two members.
 * `preset` = {fromId, toId, amount} locks From/To (Simplify flow); without it both are free selects.
 */
export default function SettleModal({ open, onClose, groupId, members = [], preset, onDataChanged }) {
  const toast = useToast()
  const locked = Boolean(preset)
  const [fromId, setFromId] = useState('')
  const [toId, setToId] = useState('')
  const [amount, setAmount] = useState('')
  const [touched, setTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const [serverError, setServerError] = useState('')
  const [done, setDone] = useState(null)

  useEffect(() => {
    if (!open) return
    setFromId(preset ? String(preset.fromId) : '')
    setToId(preset ? String(preset.toId) : '')
    setAmount(preset ? Number(preset.amount).toFixed(2) : '')
    setTouched(false)
    setServerError('')
    setDone(null)
    setSaving(false)
  }, [open, preset])

  const nameOf = (id) => members.find((m) => String(m.id) === String(id))?.name ?? ''
  const fromName = preset && String(preset.fromId) === fromId ? preset.fromName : nameOf(fromId)
  const toName = preset && String(preset.toId) === toId ? preset.toName : nameOf(toId)

  const errors = {}
  if (!fromId) errors.from = 'Choose who paid'
  if (!toId) errors.to = 'Choose who received'
  else if (fromId === toId) errors.to = 'Pick two different people'
  if (!amount.trim()) errors.amount = 'Enter an amount'
  else if (!AMOUNT_RE.test(amount.trim())) errors.amount = 'Use a number with up to 2 decimals'
  else if (Number(amount) <= 0) errors.amount = 'Amount must be more than zero'
  const valid = Object.keys(errors).length === 0

  const submit = async (e) => {
    e?.preventDefault()
    setTouched(true)
    if (!valid || saving) return
    setSaving(true)
    setServerError('')
    try {
      const value = Number(amount).toFixed(2)
      await createSettlement(groupId, { fromId: Number(fromId), toId: Number(toId), amount: value })
      setDone({ fromName, toName, amount: value })
      toast.success(`${fromName} paid ${toName} Rs ${value}`, { description: 'Balances updated.' })
      onDataChanged?.()
      setTimeout(() => onClose?.(), 1400)
    } catch (err) {
      setServerError(err.message)
      toast.error('Could not record the payment', { description: err.message })
    } finally {
      setSaving(false)
    }
  }

  const memberOptions = members.map((m) => ({ value: String(m.id), label: m.name }))
  const show = (k) => (touched ? errors[k] : undefined)

  return (
    <Modal
      open={open}
      onClose={saving ? undefined : onClose}
      icon={HandCoins}
      title={done ? 'Payment recorded' : 'Settle up'}
      description={done ? undefined : 'Record a payment made outside the app. Balances update instantly.'}
      footer={
        !done && (
          <>
            <Button variant="secondary" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button icon={CheckCircle2} loading={saving} onClick={submit}>
              Mark as paid
            </Button>
          </>
        )
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center py-6 text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 18 }}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white shadow-[0_10px_30px_-8px_rgb(16_185_129/0.7)]"
            >
              <CheckCircle2 size={32} />
            </motion.div>
            <p className="mt-4 font-display text-lg font-bold text-slate-900">
              {done.fromName} paid {done.toName}
            </p>
            <p className="money mt-1 text-2xl font-extrabold text-brand-600">{formatMoney(done.amount)}</p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate exit={{ opacity: 0 }} className="flex flex-col gap-5">
            {locked ? (
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <Person label="From" name={fromName} />
                <ArrowRight className="shrink-0 text-slate-400" size={20} aria-hidden="true" />
                <Person label="To" name={toName} align="right" />
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-start">
                <Select label="From" required placeholder="Who paid?" value={fromId} onChange={(e) => setFromId(e.target.value)} options={memberOptions} error={show('from')} />
                <ArrowRight className="mx-auto hidden text-slate-400 sm:mt-10 sm:block" size={18} aria-hidden="true" />
                <Select label="To" required placeholder="Who received?" value={toId} onChange={(e) => setToId(e.target.value)} options={memberOptions} error={show('to')} />
              </div>
            )}
            <Input
              label="Amount"
              required
              icon={IndianRupee}
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))}
              onBlur={() => setTouched(true)}
              error={show('amount')}
              inputClassName="money text-base font-semibold"
            />
            <AnimatePresence>
              {serverError && (
                <motion.div
                  role="alert"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2 rounded-xl border border-debt-200 bg-debt-50 p-3 text-sm text-debt-700"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{serverError}</span>
                </motion.div>
              )}
            </AnimatePresence>
            <button type="submit" hidden />
          </motion.form>
        )}
      </AnimatePresence>
    </Modal>
  )
}

function Person({ label, name, align = 'left' }) {
  return (
    <div className={`flex min-w-0 items-center gap-3 ${align === 'right' ? 'flex-row-reverse text-right' : ''}`}>
      <Avatar name={name} size="md" />
      <div className="min-w-0">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
        <p className="truncate font-semibold text-slate-900">{name}</p>
      </div>
    </div>
  )
}
