import { cn } from '../../lib/cn'
import Avatar from './Avatar'

const overflowSizes = {
  xs: 'h-6 min-w-6 text-[10px]',
  sm: 'h-8 min-w-8 text-xs',
  md: 'h-10 min-w-10 text-xs',
  lg: 'h-12 min-w-12 text-sm',
}
const overlap = { xs: '-ml-1.5', sm: '-ml-2', md: '-ml-2.5', lg: '-ml-3' }

/** Overlapping avatars; extra members collapse into a "+N" bubble. `names`: string[] */
export default function AvatarStack({ names = [], max = 4, size = 'sm', className }) {
  const shown = names.slice(0, max)
  const extra = names.length - shown.length

  return (
    <div className={cn('flex items-center', className)}>
      {shown.map((name, i) => (
        <Avatar
          key={`${name}-${i}`}
          name={name}
          size={size}
          ring
          className={cn(i > 0 && overlap[size], 'transition-transform duration-200 hover:z-10 hover:-translate-y-0.5')}
        />
      ))}
      {extra > 0 && (
        <span
          title={names.slice(max).join(', ')}
          className={cn(
            'inline-flex items-center justify-center rounded-full bg-slate-100 px-1.5 font-semibold text-slate-600 ring-2 ring-white',
            overlap[size],
            overflowSizes[size] ?? overflowSizes.sm,
          )}
        >
          +{extra}
        </span>
      )}
    </div>
  )
}
