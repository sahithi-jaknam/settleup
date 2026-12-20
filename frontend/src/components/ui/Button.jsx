import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { cn } from '../../lib/cn'

const MotionLink = motion.create(Link)

const base =
  'relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap font-semibold ' +
  'transition-[background-color,border-color,color,box-shadow] duration-200 ' +
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 ' +
  'disabled:pointer-events-none disabled:opacity-55'

const variants = {
  primary:
    'bg-brand-500 text-white shadow-[0_1px_0_rgb(255_255_255/0.25)_inset,0_6px_16px_-6px_rgb(16_185_129/0.6)] hover:bg-brand-600',
  secondary:
    'bg-white text-slate-800 border border-slate-200 shadow-card hover:border-slate-300 hover:bg-slate-50',
  ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900',
  danger:
    'bg-debt-500 text-white shadow-[0_6px_16px_-6px_rgb(244_63_94/0.6)] hover:bg-debt-600',
  accent:
    'bg-accent-500 text-white shadow-[0_6px_16px_-6px_rgb(99_102_241/0.6)] hover:bg-accent-600',
  light: 'bg-white text-navy-900 hover:bg-slate-100 shadow-float',
  outlineDark: 'border border-white/15 bg-white/5 text-white hover:bg-white/10',
}

const sizes = {
  sm: 'h-9 px-3.5 text-sm rounded-xl',
  md: 'h-11 px-5 text-sm rounded-xl',
  lg: 'h-12 px-6 text-base rounded-xl',
  xl: 'h-14 px-7 text-base rounded-2xl',
}

const iconOnlySizes = {
  sm: 'h-9 w-9 rounded-xl',
  md: 'h-11 w-11 rounded-xl',
  lg: 'h-12 w-12 rounded-xl',
  xl: 'h-14 w-14 rounded-2xl',
}

const iconSize = { sm: 16, md: 18, lg: 18, xl: 20 }

/**
 * Button with variants, sizes, a loading spinner and optional icons.
 * Pass `to` to render a router Link, or `href` to render an anchor.
 * Icon-only buttons need a `title` (used for the tooltip and aria-label).
 */
const Button = forwardRef(function Button(
  {
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    icon: Icon,
    iconRight: IconRight,
    iconOnly = false,
    fullWidth = false,
    to,
    href,
    type = 'button',
    className,
    children,
    ...props
  },
  ref,
) {
  const classes = cn(
    base,
    variants[variant] ?? variants.primary,
    iconOnly ? iconOnlySizes[size] : sizes[size],
    fullWidth && 'w-full',
    className,
  )
  const px = iconSize[size] ?? 18
  const content = (
    <>
      {loading ? (
        <Loader2 size={px} className="animate-spin" aria-hidden="true" />
      ) : (
        Icon && <Icon size={px} strokeWidth={2.2} aria-hidden="true" />
      )}
      {!iconOnly && children}
      {!iconOnly && IconRight && !loading && <IconRight size={px} strokeWidth={2.2} aria-hidden="true" />}
    </>
  )

  const motionProps = {
    whileTap: { scale: 0.96 },
    whileHover: { y: -1 },
    transition: { type: 'spring', stiffness: 500, damping: 30 },
  }
  const a11y = iconOnly && props.title && !props['aria-label'] ? { 'aria-label': props.title } : {}

  if (to) {
    return (
      <MotionLink ref={ref} to={to} className={classes} {...motionProps} {...a11y} {...props}>
        {content}
      </MotionLink>
    )
  }
  if (href) {
    return (
      <motion.a ref={ref} href={href} className={classes} {...motionProps} {...a11y} {...props}>
        {content}
      </motion.a>
    )
  }
  return (
    <motion.button
      ref={ref}
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...motionProps}
      {...a11y}
      {...props}
    >
      {content}
    </motion.button>
  )
})

export default Button
