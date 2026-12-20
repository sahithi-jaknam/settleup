import { CalendarDays, Users } from 'lucide-react'
import { AvatarStack, Badge, Card } from '../../components/ui'
import { initialsOf } from '../../lib/avatar'
import { coverFor, formatCreated, pluralize } from './groupUtils'

/** Group identity card: generated cover band, name, status, meta line and member avatars. */
export default function GroupHeaderCard({ group }) {
  const names = group.members.map((m) => m.name)

  return (
    <Card animate padding="none" className="relative mb-6 overflow-hidden">
      <div className="relative h-24 overflow-hidden sm:h-28" style={{ backgroundImage: coverFor(group.name) }} aria-hidden="true">
        <div className="dot-grid absolute inset-0 opacity-70" />
        <span className="absolute -bottom-7 right-5 select-none font-display text-[6.5rem] font-extrabold leading-none text-white/15">
          {initialsOf(group.name)}
        </span>
      </div>

      <div className="relative flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:pb-6">
        <div className="flex min-w-0 items-end gap-4">
          <span
            className="-mt-8 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-extrabold text-white shadow-float ring-4 ring-white"
            style={{ backgroundImage: coverFor(group.name) }}
            aria-hidden="true"
          >
            {initialsOf(group.name)}
          </span>
          <div className="min-w-0 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="truncate text-xl font-bold text-slate-900 sm:text-2xl">{group.name}</h2>
              {group.memberCount > 0 ? (
                <Badge tone="brand" dot size="xs">
                  Active
                </Badge>
              ) : (
                <Badge tone="warning" dot size="xs">
                  Needs members
                </Badge>
              )}
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Users size={15} className="text-slate-400" aria-hidden="true" />
                {group.memberCount > 0 ? pluralize(group.memberCount, 'member') : 'No members yet'}
              </span>
              <span className="inline-flex items-center gap-1.5" title={new Date(group.createdAt).toLocaleString('en-IN')}>
                <CalendarDays size={15} className="text-slate-400" aria-hidden="true" />
                Created {formatCreated(group.createdAt)}
              </span>
            </p>
          </div>
        </div>

        {names.length > 0 ? (
          <AvatarStack names={names} max={5} size="md" />
        ) : (
          <div className="flex items-center" aria-hidden="true">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`h-10 w-10 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 ring-2 ring-white ${i ? '-ml-2.5' : ''}`}
              />
            ))}
          </div>
        )}
      </div>
    </Card>
  )
}
