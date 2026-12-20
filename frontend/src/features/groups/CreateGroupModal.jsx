import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Users } from 'lucide-react'
import { Button, Input, Modal, useToast } from '../../components/ui'
import { createGroup } from '../../api/groupsApi'
import MemberChipInput from './MemberChipInput'
import { cleanName, pluralize, validateMemberName, validateName } from './groupUtils'

const FORM_ID = 'create-group-form'
const EMPTY = { name: '', names: [], draft: '', nameError: null, memberError: null }

/** "New group" dialog: group name + member chips. Navigates to the new group on success. */
export default function CreateGroupModal({ open, onClose, onCreated }) {
  const toast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [submitting, setSubmitting] = useState(false)

  const update = (patch) => setForm((f) => ({ ...f, ...patch }))

  const close = () => {
    if (submitting) return
    onClose()
    setForm(EMPTY)
  }

  const addMember = (raw) => {
    const error = validateMemberName(raw, form.names)
    if (error) {
      update({ memberError: error })
      return false
    }
    update({ names: [...form.names, cleanName(raw)], draft: '', memberError: null })
    return true
  }

  const removeMember = (index) => update({ names: form.names.filter((_, i) => i !== index), memberError: null })

  const submit = async (e) => {
    e.preventDefault()
    const nameError = validateName(form.name, 'Group name')

    // A name still sitting in the member field counts too, if it is valid.
    let names = form.names
    let memberError = null
    if (form.draft.trim()) {
      memberError = validateMemberName(form.draft, names)
      if (!memberError) names = [...names, cleanName(form.draft)]
    }

    if (nameError || memberError) {
      update({ nameError, memberError })
      return
    }
    update({ names, draft: '' })

    setSubmitting(true)
    try {
      const group = await createGroup(cleanName(form.name), names)
      toast.success(`${group.name} is ready`, {
        description: names.length ? `${pluralize(names.length, 'member')} added. Start adding expenses.` : 'Add members to start splitting.',
      })
      onCreated?.(group)
      setSubmitting(false)
      onClose()
      setForm(EMPTY)
      navigate(`/groups/${group.id}`)
    } catch (err) {
      setSubmitting(false)
      toast.error('Could not create the group', { description: err.message })
    }
  }

  return (
    <Modal
      open={open}
      onClose={close}
      icon={Users}
      title="Create a new group"
      description="Name it, add the people who share costs, and you are ready to split."
      footer={
        <>
          <Button variant="secondary" onClick={close} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" form={FORM_ID} icon={Sparkles} loading={submitting}>
            {submitting ? 'Creating…' : 'Create group'}
          </Button>
        </>
      }
    >
      <form id={FORM_ID} onSubmit={submit} noValidate className="flex flex-col gap-5">
        <Input
          label="Group name"
          required
          autoFocus
          placeholder="e.g. Goa trip, Flat 402, Friday dinner"
          value={form.name}
          maxLength={60}
          onChange={(e) => update({ name: e.target.value, nameError: null })}
          onBlur={() => form.name && update({ nameError: validateName(form.name, 'Group name') })}
          error={form.nameError}
          hint="2 to 40 characters."
          disabled={submitting}
        />
        <MemberChipInput
          names={form.names}
          draft={form.draft}
          onDraftChange={(draft) => update({ draft, memberError: null })}
          onAdd={addMember}
          onRemove={removeMember}
          error={form.memberError}
          disabled={submitting}
        />
      </form>
    </Modal>
  )
}
