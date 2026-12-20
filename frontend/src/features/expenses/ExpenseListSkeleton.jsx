import { Skeleton } from '../../components/ui'

/** Placeholder rows matching ExpenseCard. */
export default function ExpenseListSkeleton({ rows = 4 }) {
  return (
    <div role="status" aria-label="Loading expenses">
      <div className="mb-4 flex items-center justify-between">
        <Skeleton className="h-5 w-52" />
        <Skeleton className="h-9 w-32" rounded="rounded-xl" />
      </div>
      <div className="space-y-3" aria-hidden="true">
        {Array.from({ length: rows }, (_, i) => (
          <div key={i} className="card flex items-center gap-4 p-4 sm:p-5">
            <Skeleton className="h-11 w-11 shrink-0" rounded="rounded-xl" />
            <div className="flex-1">
              <Skeleton className="h-4 w-2/5" />
              <Skeleton className="mt-2.5 h-3 w-1/3" />
            </div>
            <div className="flex flex-col items-end gap-2">
              <Skeleton className="h-5 w-24" />
              <Skeleton className="h-4 w-14" rounded="rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
