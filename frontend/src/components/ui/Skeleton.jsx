import { cn } from '../../lib/cn'

/** Shimmering placeholder block. Size it with className (h-4 w-32, etc). */
export default function Skeleton({ className, rounded = 'rounded-lg' }) {
  return <div aria-hidden="true" className={cn('shimmer', rounded, className)} />
}

/** Text lines placeholder. */
export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={cn('flex flex-col gap-2', className)} aria-hidden="true">
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn('h-3', i === lines - 1 ? 'w-2/3' : 'w-full')} />
      ))}
    </div>
  )
}

/** List row placeholder matching an avatar + text + amount row. */
export function SkeletonRow({ className }) {
  return (
    <div className={cn('flex items-center gap-4 py-3', className)} aria-hidden="true">
      <Skeleton className="h-10 w-10" rounded="rounded-full" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton className="h-3.5 w-1/3" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <Skeleton className="h-4 w-20" />
    </div>
  )
}

/** Card placeholder matching a StatCard. */
export function SkeletonStat({ className }) {
  return (
    <div className={cn('card p-5 sm:p-6', className)} aria-hidden="true">
      <div className="flex items-center justify-between">
        <Skeleton className="h-3.5 w-24" />
        <Skeleton className="h-10 w-10" rounded="rounded-xl" />
      </div>
      <Skeleton className="mt-4 h-7 w-32" />
      <Skeleton className="mt-3 h-3 w-20" />
    </div>
  )
}

/** Generic card placeholder with a few rows. */
export function SkeletonCard({ rows = 3, className }) {
  return (
    <div className={cn('card p-5 sm:p-6', className)} role="status" aria-label="Loading">
      <Skeleton className="mb-2 h-5 w-40" />
      <div className="divide-y divide-slate-100">
        {Array.from({ length: rows }, (_, i) => (
          <SkeletonRow key={i} />
        ))}
      </div>
    </div>
  )
}
