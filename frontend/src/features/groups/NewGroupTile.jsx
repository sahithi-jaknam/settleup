import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { cardLayoutTransition, cardVariants } from './cardMotion'

/** Dashed "create" tile shown at the end of the groups grid. */
export default function NewGroupTile({ onClick, index = 0, ref }) {
  return (
    <motion.button
      type="button"
      ref={ref}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      animate="show"
      exit="exit"
      layout
      transition={cardLayoutTransition}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group flex min-h-[15.5rem] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white/50 p-6 text-center transition-colors duration-200 hover:border-brand-400 hover:bg-brand-50/50 focus-visible:border-brand-500 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-500/30"
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card ring-1 ring-slate-200 transition-transform duration-300 group-hover:rotate-90 group-hover:bg-brand-500 group-hover:text-white group-hover:ring-brand-500">
        <Plus size={22} aria-hidden="true" />
      </span>
      <span>
        <span className="block font-display font-bold text-slate-900">New group</span>
        <span className="mt-0.5 block text-sm text-slate-500">A trip, a flat, a dinner…</span>
      </span>
    </motion.button>
  )
}
