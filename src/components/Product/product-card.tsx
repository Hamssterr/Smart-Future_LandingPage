import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";

import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { formatCategory } from "@/lib/helper";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg dark:bg-slate-900/60">
      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1">
        {product.isNewArrival && (
          <span className="rounded-full bg-blue-500/10 px-2 py-0.5 text-[9px] font-semibold text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
            New
          </span>
        )}

        {product.isBestSeller && (
          <span className="rounded-full bg-orange-500/10 px-2 py-0.5 text-[9px] font-semibold text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
            Best
          </span>
        )}
      </div>

      {/* Image Section */}
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-square w-full overflow-hidden bg-white">
        <Image
          src={product.image || "/Image/placeholder.png"}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-8 transition-transform duration-700 ease-out group-hover:scale-105"
          priority={priority}
        />
      </Link>

      <div className="flex flex-1 flex-col p-3">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="truncate text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
            {formatCategory(product.category)}
          </span>

          <div className="flex shrink-0 items-center gap-1">
            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
            <span className="text-[11px] font-medium">{product.rating}</span>
          </div>
        </div>

        <Link href={`/product/${product.slug}`}>
          <h3 className="line-clamp-2 min-h-9 text-xs font-semibold leading-4 text-slate-900 transition-colors group-hover:text-primary dark:text-slate-100">
            {product.name}
          </h3>
        </Link>

        <div className="mt-3 flex items-end justify-between gap-2">
          <div className="min-w-0">
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="block text-[9px] text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}

            <span className="block text-sm font-bold text-slate-900 dark:text-white">
              {formatPrice(product.price)}
            </span>
          </div>

          <Button
            render={<Link href={`/product/${product.slug}`} />}
            nativeButton={false}
            size="xs"
            className="h-7 shrink-0 rounded-full px-3 text-[10px]">
            Xem chi tiết
          </Button>
        </div>
      </div>
    </div>
  );
}
