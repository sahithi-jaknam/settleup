import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { UserPlus, Users } from 'lucide-react'
import { Avatar, Badge, Button, Card, Input, useToast } from '../../components/ui'
import { addMember } from '../../api/groupsApi'
import { cn } from '../../lib/cn'
import { cleanName, pluralize, validateName } from './groupUtils'

/**
 * Members list with an inline "Add member" form.
 * Length rules are checked in the browser; duplicate names are reported by the backend
 * and shown under the field. `inputRef` lets the page focus the field from its header button.
 */
export default function MembersCard({ group, onMemberAdded, inputRef }) {
  const toast = useToast()
  const [name, setName] = useState('')
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [highlightId, setHighlightId] = useState(null)

  useEffect(() => {
    if (!highlightId) return undefined
    const t = setTimeout(() => setHighlightId(null), 1800)
    return () => clearTimeout(t)
  }, [highlightId])

  const submit = async (e) => {
    e.preventDefault()
    const clientError = validateName(name, 'Name')
    if (clientError) {
      setError(clientError)
      return
    }
    setSaving(true)
    try {
      const member = await addMember(group.id, cleanName(name))
      onMemberAdded(member)
      setHighlightId(member.id)
      setName('')
      setError(null)
      toast.success(`${member.name} joined ${group.name}`)
    } catch (err) {
      if (err.status === 400) {
        setError(err.message) // e.g. "A member named 'asha' already exists in this group"
      } else {
        toast.error('Could not add the member', { description: err.message })
      }
    } finally {
      setSaving(false)
      inputRef?.current?.focus()
    }
  }

  const members = group.members

  return (
    <Card animate className="mb-8 scroll-mt-24" id="members">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">Members</h2>
            <Badge tone="neutral" size="xs">
              {members.length}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-slate-500">Everyone who shares costs in this group.</p>
        </div>

        <form onSubmit={submit} noValidate className="flex w-full items-start gap-2 lg:max-w-md">
          <Input
            ref={inputRef}
            icon={UserPlus}
            placeholder="Add a member, e.g. Priya"
            aria-label="New member name"
            value={name}
            maxLength={60}
            onChange={(e) => {
              setName(e.target.value)
              setError(null)
            }}
            error={error}
            disabled={saving}
            className="min-w-0 flex-1"
          />
          <Button type="submit" loading={saving} icon={UserPlus} className="shrink-0">
            <span className="hidden sm:inline">Add member</span>
            <span className="sm:hidden">Add</span>
          </Button>
        </form>
      </div>

      {members.length === 0 ? (
        <div className="mt-6 flex flex-col items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 px-6 py-8 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card ring-1 ring-slate-200">
            <Users size={22} aria-hidden="true" />
          </span>
          <p className="mt-1 font-display font-bold text-slate-900">No members yet</p>
          <p className="max-w-sm text-sm text-slate-500">
            Add the people who share costs. You need at least two to start splitting expenses.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label={pluralize(members.length, 'member')}>
          <AnimatePresence initial={false}>
            {members.map((m, i) => (
              <motion.li
                key={m.id}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                className={cn(
                  'flex items-center gap-3 rounded-xl border p-3 transition-colors duration-700',
                  highlightId === m.id ? 'border-brand-300 bg-brand-50' : 'border-slate-200 bg-white hover:border-slate-300',
                )}
              >
                <Avatar name={m.name} size="md" />
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">{m.name}</p>
                  <p className="text-xs text-slate-500">{highlightId === m.id ? 'Just added' : `Member ${i + 1}`}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}
    </Card>
  )
}
