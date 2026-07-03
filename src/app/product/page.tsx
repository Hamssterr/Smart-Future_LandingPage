"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products } from "../../../public/data/product";
import { ProductFilterBar } from "@/components/Product/product-filter-bar";
import { ProductGrid } from "@/components/Product/product-grid";
import { ProductPagination } from "@/components/Product/product-pagination";
import { ProductEmptyState } from "@/components/Product/product-empty-state";

const PRODUCTS_PER_PAGE = 15;

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialBrand = searchParams.get("brand") || "all";

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState(initialBrand);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  // Simulate network loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500); // 1.5 seconds loading simulation

    return () => clearTimeout(timer);
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = products;

    // 1. Search Filter
    if (searchQuery.trim() !== "") {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQuery) ||
          p.shortDescription.toLowerCase().includes(lowerQuery),
      );
    }

    // 2. Status Filter
    if (statusFilter !== "all") {
      if (statusFilter === "featured") {
        result = result.filter((p) => p.isFeatured);
      } else if (statusFilter === "best-seller") {
        result = result.filter((p) => p.isBestSeller);
      } else if (statusFilter === "new-arrival") {
        result = result.filter((p) => p.isNewArrival);
      }
    }

    // 3. Price Filter
    if (priceFilter !== "all") {
      result = result.filter((p) => {
        if (priceFilter === "under-100") return p.price < 100;
        if (priceFilter === "100-300") return p.price >= 100 && p.price <= 300;
        if (priceFilter === "300-600") return p.price > 300 && p.price <= 600;
        if (priceFilter === "above-600") return p.price > 600;
        return true;
      });
    }

    // 4. Brand Filter
    if (brandFilter !== "all") {
      result = result.filter((p) => p.brandId === brandFilter);
    }

    return result;
  }, [searchQuery, statusFilter, priceFilter, brandFilter]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, priceFilter, brandFilter]);

  // Pagination logic
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / PRODUCTS_PER_PAGE);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE,
  );

  const handleClearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setPriceFilter("all");
    setBrandFilter("all");
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24 pt-24 sm:pt-32 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            Our Products
          </h1>
          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-muted-foreground">
            Explore our curated collection of premium smart technology devices
            designed for the modern lifestyle.
          </p>
        </div>

        {/* Filters */}
        <div className="mb-10">
          <ProductFilterBar
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            priceFilter={priceFilter}
            setPriceFilter={setPriceFilter}
            brandFilter={brandFilter}
            setBrandFilter={setBrandFilter}
          />
        </div>

        {/* Content */}
        {isLoading ? (
          <ProductGrid products={[]} isLoading={true} />
        ) : totalItems > 0 ? (
          <>
            <ProductGrid products={paginatedProducts} isLoading={false} />
            {totalPages > 1 && (
              <ProductPagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={totalItems}
                itemsPerPage={PRODUCTS_PER_PAGE}
                onPageChange={setCurrentPage}
              />
            )}
          </>
        ) : (
          <ProductEmptyState onClearFilters={handleClearFilters} />
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 dark:bg-slate-950" />}>
      <ProductsContent />
    </Suspense>
  );
}
