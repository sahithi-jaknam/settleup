import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { fadeRise } from '../../lib/motion'

/** Dashed "create" tile shown at the end of the groups grid. */
export default function NewGroupTile({ onClick }) {
  return (
    <motion.button
      type="button"
      variants={fadeRise}
      layout
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group flex min-h-[15.5rem] flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-slate-300 bg-white/50 p-6 text-center transition-colors duration-200 hover:border-brand-400 hover:bg-brand-50/50"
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
