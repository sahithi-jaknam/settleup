import { useId, useRef } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { SPLIT_OPTIONS } from './splitOptions'

/** Segmented control (radio group) with an animated selected pill. Arrow keys move the selection. */
export default function SplitTypeControl({ value, onChange, disabled }) {
  const groupId = useId()
  const ref = useRef(null)

  const onKeyDown = (e) => {
    const i = SPLIT_OPTIONS.findIndex((o) => o.id === value)
    let next = null
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % SPLIT_OPTIONS.length
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + SPLIT_OPTIONS.length) % SPLIT_OPTIONS.length
    if (next == null) return
    e.preventDefault()
    onChange(SPLIT_OPTIONS[next].id)
    ref.current?.querySelectorAll('[role="radio"]')[next]?.focus()
  }

  return (
    <LayoutGroup id={groupId}>
      <div
        ref={ref}
        role="radiogroup"
        aria-label="Split type"
        onKeyDown={onKeyDown}
        className="grid grid-cols-3 gap-1 rounded-2xl bg-slate-100 p-1 ring-1 ring-inset ring-slate-200/70"
      >
        {SPLIT_OPTIONS.map((opt) => {
          const active = opt.id === value
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              disabled={disabled}
              onClick={() => onChange(opt.id)}
              title={opt.hint}
              className={cn(
                'relative flex min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-2.5 text-sm font-semibold transition-colors sm:flex-row sm:gap-2',
                'focus-visible:outline-offset-0',
                active ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800',
              )}
            >
              {active && (
                <motion.span
                  layoutId="split-pill"
                  className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_2px_rgb(15_23_42/0.08),0_4px_12px_-4px_rgb(15_23_42/0.12)] ring-1 ring-slate-200/80"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                />
              )}
              <opt.icon size={16} className={cn('relative', active && 'text-brand-600')} aria-hidden="true" />
              <span className="relative">{opt.label}</span>
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}
