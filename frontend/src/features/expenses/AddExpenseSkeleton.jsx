import { Skeleton } from '../../components/ui'

/** Placeholder matching the two-column add-expense layout. */
export default function AddExpenseSkeleton() {
  return (
    <div role="status" aria-label="Loading">
      <div className="mb-8">
        <Skeleton className="mb-4 h-4 w-56" />
        <Skeleton className="h-9 w-64" />
        <Skeleton className="mt-3 h-4 w-96 max-w-full" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-8" aria-hidden="true">
        <div className="flex flex-col gap-6">
          <div className="card p-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="mt-6 h-11 w-full" rounded="rounded-xl" />
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <Skeleton className="h-11" rounded="rounded-xl" />
              <Skeleton className="h-11" rounded="rounded-xl" />
            </div>
          </div>
          <div className="card p-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="mt-5 h-12 w-full" rounded="rounded-2xl" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="mt-3 flex items-center gap-3 rounded-xl border border-slate-100 p-3">
                <Skeleton className="h-5 w-5" rounded="rounded-md" />
                <Skeleton className="h-8 w-8" rounded="rounded-full" />
                <Skeleton className="h-4 w-28" />
                <Skeleton className="ml-auto h-4 w-16" />
              </div>
            ))}
          </div>
        </div>
        <div className="card overflow-hidden">
          <Skeleton className="h-32 w-full" rounded="rounded-none" />
          <div className="space-y-3 p-6">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-16 w-full" rounded="rounded-xl" />
            <Skeleton className="h-12 w-full" rounded="rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  )
}
