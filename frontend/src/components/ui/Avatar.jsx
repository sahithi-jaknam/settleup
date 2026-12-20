import { cn } from '../../lib/cn'
import { gradientFor, initialsOf } from '../../lib/avatar'

const sizes = {
  xs: 'h-6 w-6 text-[10px]',
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
  xl: 'h-16 w-16 text-lg',
}

/** Round avatar with initials on a gradient that is stable for each name. */
export default function Avatar({ name = '', size = 'md', ring = false, className, title, ...props }) {
  return (
    <span
      title={title ?? name}
      role="img"
      aria-label={name}
      style={{ backgroundImage: gradientFor(name) }}
      className={cn(
        'inline-flex shrink-0 select-none items-center justify-center rounded-full font-display font-bold text-white',
        'shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]',
        ring && 'ring-2 ring-white',
        sizes[size] ?? sizes.md,
        className,
      )}
      {...props}
    >
      {initialsOf(name)}
    </span>
  )
}

/** Avatar chip: avatar plus name in a pill. */
export function AvatarChip({ name, size = 'xs', className }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white py-0.5 pl-0.5 pr-2.5 text-xs font-medium text-slate-700',
        className,
      )}
    >
      <Avatar name={name} size={size} />
      {name}
    </span>
  )
}
