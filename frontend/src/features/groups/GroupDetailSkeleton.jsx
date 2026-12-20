import { Skeleton, SkeletonStat } from '../../components/ui'

/** Loading placeholder for the group detail header, stats and members card. */
export default function GroupDetailSkeleton() {
  return (
    <div role="status" aria-label="Loading group">
      <div className="mb-8">
        <Skeleton className="mb-4 h-4 w-48" />
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-3 h-4 w-80 max-w-full" />
      </div>
      <div className="card mb-6 overflow-hidden" aria-hidden="true">
        <Skeleton className="h-24 w-full sm:h-28" rounded="rounded-none" />
        <div className="flex items-end gap-4 px-5 pb-5 sm:px-6 sm:pb-6">
          <Skeleton className="-mt-8 h-16 w-16 ring-4 ring-white" rounded="rounded-2xl" />
          <div className="flex-1 pt-3">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="mt-2 h-4 w-40" />
          </div>
        </div>
      </div>
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <SkeletonStat />
        <SkeletonStat />
        <SkeletonStat />
      </div>
      <div className="card mb-8 p-5 sm:p-6" aria-hidden="true">
        <Skeleton className="h-5 w-32" />
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3">
              <Skeleton className="h-10 w-10" rounded="rounded-full" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
