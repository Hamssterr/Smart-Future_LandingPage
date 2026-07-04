"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
}

export function ProductPagination({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
}: ProductPaginationProps) {
  if (totalItems === 0) return null;

  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  // Generate page numbers
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePageChange = (page: number) => {
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
      <div className="text-sm text-muted-foreground">
        Hiển thị{" "}
        <span className="font-medium text-foreground">{startItem}</span> đến{" "}
        <span className="font-medium text-foreground">{endItem}</span> của{" "}
        <span className="font-medium text-foreground">{totalItems}</span> sản
        phẩm
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/50 bg-transparent text-foreground transition-colors hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 dark:hover:bg-slate-800"
          aria-label="Previous page">
          <ChevronLeft className="h-4 w-4" />
        </button>

        {pages.map((page) => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-medium transition-colors ${
              currentPage === page
                ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                : "bg-transparent text-foreground hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}>
            {page}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/50 bg-transparent text-foreground transition-colors hover:bg-slate-100 disabled:pointer-events-none disabled:opacity-50 dark:hover:bg-slate-800"
          aria-label="Next page">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
