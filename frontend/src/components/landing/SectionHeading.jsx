import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { EASE_OUT } from '../../lib/motion'

/** Eyebrow + title + subtitle used by every landing section. */
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', className }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}
    >
      {eyebrow && (
        <p className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-700 ring-1 ring-brand-100">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-slate-500 sm:text-lg">{subtitle}</p>}
    </motion.div>
  )
}
