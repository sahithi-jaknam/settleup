import { useId, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Plus, UserPlus, X } from 'lucide-react'
import { Avatar, Button } from '../../components/ui'
import { cn } from '../../lib/cn'
import { fieldBase, fieldState } from '../../lib/field'
import { MAX_MEMBERS } from './groupUtils'

/**
 * Type a name, press Enter (or comma, or click Add) to turn it into a chip.
 * Backspace on an empty field removes the last chip. Fully controlled:
 * the parent owns `names`, `draft` and validation via `onAdd` (returns an error or null).
 */
export default function MemberChipInput({ names, draft, onDraftChange, onAdd, onRemove, error, disabled }) {
  const id = useId()
  const inputRef = useRef(null)

  const submitDraft = () => {
    onAdd(draft)
    inputRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      if (draft.trim()) submitDraft()
    } else if (e.key === 'Backspace' && !draft && names.length > 0) {
      onRemove(names.length - 1)
    }
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm font-medium text-slate-700">
          Members <span className="font-normal text-slate-400">(optional)</span>
        </label>
        <span className="text-xs tabular-nums text-slate-400">
          {names.length}/{MAX_MEMBERS}
        </span>
      </div>

      <div className="flex gap-2">
        <div className="relative min-w-0 flex-1">
          <UserPlus
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            id={id}
            value={draft}
            onChange={(e) => onDraftChange(e.target.value)}
            onKeyDown={onKeyDown}
            disabled={disabled}
            placeholder="Type a name and press Enter"
            autoComplete="off"
            maxLength={60}
            aria-invalid={error ? true : undefined}
            aria-describedby={`${id}-help`}
            className={cn(fieldBase, fieldState(error), 'h-11 pl-10 pr-3.5 text-sm')}
          />
        </div>
        <Button variant="secondary" icon={Plus} onClick={submitDraft} disabled={disabled || !draft.trim()}>
          Add
        </Button>
      </div>

      <p id={`${id}-help`} className={cn('text-xs', error ? 'font-medium text-debt-600' : 'text-slate-500')} aria-live="polite">
        {error || 'Add everyone who shares costs. You can add more people later.'}
      </p>

      <ul className="mt-1 flex min-h-9 flex-wrap gap-2" aria-label="Members to add">
        <AnimatePresence initial={false}>
          {names.map((name, i) => (
            <motion.li
              key={name.toLowerCase()}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 500, damping: 32 }}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-1 text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgb(15_23_42/0.05)]"
            >
              <Avatar name={name} size="xs" />
              <span className="max-w-[10rem] truncate">{name}</span>
              <button
                type="button"
                onClick={() => onRemove(i)}
                disabled={disabled}
                title={`Remove ${name}`}
                aria-label={`Remove ${name}`}
                className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-debt-50 hover:text-debt-600"
              >
                <X size={14} />
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
        {names.length === 0 && (
          <li className="text-sm text-slate-400">No members added yet.</li>
        )}
      </ul>
    </div>
  )
}
