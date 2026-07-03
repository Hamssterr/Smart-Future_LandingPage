import { SearchX } from "lucide-react";

interface ProductEmptyStateProps {
  onClearFilters: () => void;
}

export function ProductEmptyState({ onClearFilters }: ProductEmptyStateProps) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-3xl border border-dashed border-border/60 bg-slate-50/50 p-8 text-center dark:bg-slate-900/20">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
        <SearchX className="h-10 w-10 text-slate-400" />
      </div>
      <h3 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        No products found
      </h3>
      <p className="mb-8 max-w-md text-slate-500 dark:text-slate-400">
        We couldn&apos;t find any products matching your current filters. Try
        adjusting your search or filters to find what you&apos;re looking for.
      </p>
      <button
        onClick={onClearFilters}
        className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
      >
        Clear all filters
      </button>
    </div>
  );
}
