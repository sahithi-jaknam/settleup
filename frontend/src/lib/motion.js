/** Shared framer-motion variants so every list and card animates the same way. */

export const EASE_OUT = [0.16, 1, 0.3, 1]

export const fadeRise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE_OUT } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.4, ease: 'easeOut' } },
}

/** Parent variant: children using `fadeRise` enter one after another. */
export const staggerContainer = (stagger = 0.07, delayChildren = 0.05) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
  exit: { opacity: 0, y: -6, transition: { duration: 0.2, ease: 'easeIn' } },
}

export const springTap = { type: 'spring', stiffness: 500, damping: 30 }
