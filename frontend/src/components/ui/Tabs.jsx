import { useId, useRef } from 'react'
import { LayoutGroup, motion } from 'framer-motion'
import { cn } from '../../lib/cn'

/**
 * Horizontal tabs with an animated underline (shared layoutId).
 * `tabs`: [{id, label, icon?, count?}]. Controlled with `value` / `onChange`.
 * Arrow keys move between tabs. Pair panels with id `${idPrefix}-panel-${tab.id}`.
 */
export default function Tabs({ tabs, value, onChange, className, idPrefix }) {
  const autoId = useId()
  const prefix = idPrefix ?? autoId
  const listRef = useRef(null)

  const onKeyDown = (e) => {
    const i = tabs.findIndex((t) => t.id === value)
    let next = null
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length
    if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = tabs.length - 1
    if (next === null) return
    e.preventDefault()
    onChange(tabs[next].id)
    listRef.current?.querySelectorAll('[role="tab"]')[next]?.focus()
  }

  return (
    <LayoutGroup id={prefix}>
      <div
        ref={listRef}
        role="tablist"
        onKeyDown={onKeyDown}
        className={cn(
          'flex gap-1 overflow-x-auto border-b border-slate-200 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          className,
        )}
      >
        {tabs.map((tab) => {
          const active = tab.id === value
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${prefix}-tab-${tab.id}`}
              aria-selected={active}
              aria-controls={`${prefix}-panel-${tab.id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => onChange(tab.id)}
              className={cn(
                'relative flex shrink-0 items-center gap-2 rounded-t-lg px-3 pb-3 pt-2 text-sm font-semibold transition-colors sm:px-4',
                'focus-visible:outline-offset-[-2px]',
                active ? 'text-slate-900' : 'text-slate-500 hover:text-slate-800',
              )}
            >
              {Icon && <Icon size={16} className={active ? 'text-brand-600' : ''} aria-hidden="true" />}
              {tab.label}
              {tab.count != null && (
                <span
                  className={cn(
                    'rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none',
                    active ? 'bg-brand-100 text-brand-700' : 'bg-slate-100 text-slate-500',
                  )}
                >
                  {tab.count}
                </span>
              )}
              {active && (
                <motion.span
                  layoutId="tab-underline"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand-500"
                  transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}
