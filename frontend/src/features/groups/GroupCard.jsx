import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight, CalendarDays, Users } from 'lucide-react'
import { AvatarStack, Badge, Card } from '../../components/ui'
import HighlightText from './HighlightText'
import { cardLayoutTransition, cardVariants } from './cardMotion'
import { initialsOf } from '../../lib/avatar'
import { coverFor, formatCreated, pluralize } from './groupUtils'

/**
 * Clickable group card: generated gradient cover, member-count badge, avatars and created date.
 * `highlight` marks the matching part of the name while searching. `ref` lets AnimatePresence
 * measure the card when it leaves the grid (React 19 passes ref as a prop).
 */
export default function GroupCard({ group, highlight, index = 0, ref }) {
  const names = group.members.map((m) => m.name)

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      animate="show"
      exit="exit"
      layout
      transition={cardLayoutTransition}
      className="min-w-0"
    >
      <Card
        as={Link}
        to={`/groups/${group.id}`}
        hover
        padding="none"
        className="group block h-full overflow-hidden outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30 focus-visible:border-brand-500"
        aria-label={`Open ${group.name}, ${pluralize(group.memberCount, 'member')}`}
      >
        {/* Cover */}
        <div className="relative h-28 overflow-hidden" style={{ backgroundImage: coverFor(group.name) }}>
          <div className="dot-grid absolute inset-0 opacity-70" aria-hidden="true" />
          <span
            className="absolute -bottom-6 right-3 select-none font-display text-[5.5rem] font-extrabold leading-none text-white/15 transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105"
            aria-hidden="true"
          >
            {initialsOf(group.name)}
          </span>
          <Badge tone="dark" size="xs" icon={Users} className="absolute left-3 top-3 backdrop-blur-md">
            <span className="tabular-nums">{group.memberCount}</span>
            <span className="sr-only"> {group.memberCount === 1 ? 'member' : 'members'}</span>
          </Badge>
          <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <ArrowUpRight size={16} aria-hidden="true" />
          </span>
        </div>

        {/* Body */}
        <div className="relative px-5 pb-5">
          <div className="-mt-5 flex min-h-10 items-end">
            {names.length > 0 ? (
              <AvatarStack names={names} max={4} size="md" />
            ) : (
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-400 shadow-card ring-2 ring-white">
                <Users size={18} aria-hidden="true" />
              </span>
            )}
          </div>
          <h3 className="mt-3 truncate text-lg font-bold text-slate-900 transition-colors group-hover:text-brand-700">
            <HighlightText text={group.name} query={highlight} />
          </h3>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-500">
            {group.memberCount > 0 ? (
              <span className="inline-flex items-center gap-1.5">
                <Users size={15} className="text-slate-400" aria-hidden="true" />
                {pluralize(group.memberCount, 'member')}
              </span>
            ) : (
              <Badge tone="warning" size="xs" dot>
                No members yet
              </Badge>
            )}
            <span className="inline-flex items-center gap-1.5" title={new Date(group.createdAt).toLocaleString('en-IN')}>
              <CalendarDays size={15} className="text-slate-400" aria-hidden="true" />
              {formatCreated(group.createdAt)}
            </span>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
