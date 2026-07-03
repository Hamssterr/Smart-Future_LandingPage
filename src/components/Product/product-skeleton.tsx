export function ProductSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm dark:bg-slate-900/60">
      {/* Image Section Skeleton */}
      <div className="relative block aspect-square w-full bg-slate-100 dark:bg-slate-800 animate-pulse"></div>

      <div className="flex flex-1 flex-col p-3">
        {/* Category & Rating Skeleton */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="h-2.5 w-16 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
          <div className="h-2.5 w-8 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
        </div>

        {/* Title Skeleton */}
        <div className="space-y-1.5 mb-3">
          <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
          <div className="h-3 w-2/3 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
        </div>

        {/* Price & Button Skeleton */}
        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <div className="flex flex-col gap-1 w-1/2">
            <div className="h-2 w-10 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
            <div className="h-4 w-16 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
          </div>
          <div className="h-7 w-14 rounded-full bg-slate-200 dark:bg-slate-700 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
