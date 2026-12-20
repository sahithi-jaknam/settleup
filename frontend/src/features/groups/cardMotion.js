import { EASE_OUT } from '../../lib/motion'

/** Card enter/exit for the groups grid. `custom` = index, for a capped stagger. */
export const cardVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE_OUT, delay: Math.min(i, 8) * 0.05 },
  }),
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.18 } },
}

export const cardLayoutTransition = { layout: { type: 'spring', stiffness: 380, damping: 34 } }
