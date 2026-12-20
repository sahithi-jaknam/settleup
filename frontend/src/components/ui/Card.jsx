import { motion } from 'framer-motion'
import { cn } from '../../lib/cn'
import { fadeRise } from '../../lib/motion'

const paddings = { none: '', sm: 'p-4', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' }

/**
 * White rounded-2xl surface with a hairline border and soft shadow.
 * - `hover`: adds the 2px lift on hover.
 * - `animate`: true = fade-and-rise on mount; "inherit" = take timing from a
 *   parent motion element using `staggerContainer()` (for staggered grids).
 */
export default function Card({
  as = 'div',
  hover = false,
  padding = 'md',
  animate = false,
  className,
  children,
  ...props
}) {
  const classes = cn('card', hover && 'card-hover', paddings[padding] ?? paddings.md, className)

  if (animate) {
    const MotionTag = motion[as] ?? motion.div
    const own = animate === 'inherit' ? {} : { initial: 'hidden', animate: 'show' }
    return (
      <MotionTag variants={fadeRise} {...own} className={classes} {...props}>
        {children}
      </MotionTag>
    )
  }

  const Tag = as
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}
