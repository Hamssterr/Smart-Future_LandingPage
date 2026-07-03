import { Product } from "@/types/product";
import { ProductCard } from "@/components/Product/product-card";
import { ProductSkeleton } from "@/components/Product/product-skeleton";

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
}

export function ProductGrid({ products, isLoading = false }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-8">
      {isLoading
        ? Array.from({ length: 15 }).map((_, i) => (
            <ProductSkeleton key={`skeleton-${i}`} />
          ))
        : products.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
    </div>
  );
}
