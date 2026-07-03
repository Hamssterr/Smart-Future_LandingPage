import { Skeleton } from "@/components/ui/skeleton";

export default function ProductLoading() {
  return (
    <main className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32">
        {/* Back Button Skeleton */}
        <Skeleton className="mb-8 h-10 w-24 rounded-full" />

        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Gallery Skeleton */}
          <div className="space-y-4">
            <Skeleton className="aspect-square w-full rounded-3xl" />
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((i) => (
                <Skeleton
                  key={i}
                  className="aspect-square w-20 rounded-xl sm:w-24"
                />
              ))}
            </div>
          </div>

          {/* Right: Product Info Skeleton */}
          <div className="flex flex-col space-y-8 lg:pt-8">
            <div className="space-y-4">
              <Skeleton className="h-6 w-24 rounded-full" /> {/* Badge */}
              <Skeleton className="h-10 w-3/4 sm:h-12" /> {/* Title */}
              <div className="flex items-center gap-4">
                <Skeleton className="h-8 w-1/3" /> {/* Price */}
                <Skeleton className="h-6 w-20" /> {/* Status */}
              </div>
            </div>

            <div className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>

            <div className="space-y-4">
              <Skeleton className="h-6 w-20" /> {/* Colors title */}
              <div className="flex gap-3">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-10 w-10 rounded-full" />
                ))}
              </div>
            </div>

            <Skeleton className="h-14 w-full rounded-full" /> {/* Button */}
          </div>
        </div>

        {/* Details Section Skeleton */}
        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-3">
          {/* Main Description Skeleton */}
          <div className="space-y-6 lg:col-span-2">
            <Skeleton className="mb-8 h-8 w-40" />
            <div className="space-y-3">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} className="h-4 w-full" />
              ))}
            </div>
            <Skeleton className="mt-8 h-[400px] w-full rounded-2xl" />
          </div>

          {/* Specifications Sidebar Skeleton */}
          <div className="rounded-3xl border border-slate-200 p-8 dark:border-slate-800">
            <Skeleton className="mb-8 h-6 w-32" />
            <div className="space-y-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="flex justify-between border-b border-slate-100 py-3 dark:border-slate-800"
                >
                  <Skeleton className="h-4 w-1/3" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
