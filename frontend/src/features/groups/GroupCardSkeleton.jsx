import { Skeleton } from '../../components/ui'

/** Loading placeholder with the same shape as GroupCard. */
export default function GroupCardSkeleton() {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <Skeleton className="h-28 w-full" rounded="rounded-none" />
      <div className="px-5 pb-5">
        <div className="-mt-5 flex">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className={`h-10 w-10 ring-2 ring-white ${i ? '-ml-2.5' : ''}`} rounded="rounded-full" />
          ))}
        </div>
        <Skeleton className="mt-4 h-5 w-2/3" />
        <div className="mt-3 flex gap-4">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
    </div>
  )
}
