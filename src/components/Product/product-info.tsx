"use client";

import Image from "next/image";
import { Star, ShoppingCart, Zap } from "lucide-react";
import { toast } from "sonner";
import { Product } from "@/types/product";
import { Brand } from "@/types/brand";
import { formatCategory, formatPrice } from "@/lib/helper";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/use-cart-store";
import Link from "next/link";

interface ProductInfoProps {
  product: Product;
  brand?: Brand;
}

export function ProductInfo({ product, brand }: ProductInfoProps) {
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1,
    });

    toast.success("Thêm vào giỏ hàng thành công!", {
      description: `${product.name} đã được thêm vào giỏ hàng của bạn.`,
    });
  };

  return (
    <div className="flex flex-col">
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex rounded-full bg-slate-200 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-800 dark:bg-slate-800 dark:text-slate-300">
          {formatCategory(product.category)}
        </span>

        {brand && (
          <div className="flex items-center gap-2">
            <div className="relative h-6 w-6 overflow-hidden rounded-full bg-white">
              <Image
                src={brand.logo}
                alt={brand.name}
                fill
                className="object-contain p-0.5"
              />
            </div>
            <span className="text-sm font-medium text-muted-foreground">
              {brand.name}
            </span>
          </div>
        )}
      </div>

      <h1 className="mb-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        {product.name}
      </h1>

      <div className="mb-6 flex items-center gap-4">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`h-5 w-5 ${
                i < Math.floor(product.rating)
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-200 text-slate-200 dark:fill-slate-800 dark:text-slate-800"
              }`}
            />
          ))}
        </div>
        <span className="text-sm font-medium text-muted-foreground">
          {product.rating} ({product.reviewCount} reviews)
        </span>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="text-lg text-muted-foreground line-through sm:text-xl">
            {formatPrice(product.originalPrice)}
          </span>
        )}
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="inline-flex items-center rounded-md bg-red-500/10 px-2 py-1 text-xs font-semibold text-red-600 ring-1 ring-inset ring-red-500/20 dark:text-red-400">
            Giảm{" "}
            {Math.round(
              ((product.originalPrice - product.price) /
                product.originalPrice) *
                100,
            )}
            %
          </span>
        )}
      </div>

      <p className="mb-10 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
        {product.shortDescription}
      </p>

      {/* CTAs */}
      <div className="mt-auto flex flex-row gap-3 sm:gap-4">
        <Button
          onClick={handleAddToCart}
          size="lg"
          className="h-12 flex-1 rounded-full text-base font-semibold shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 sm:h-14">
          <ShoppingCart className="mr-2 h-5 w-5" />
          Thêm vào giỏ hàng
        </Button>
        <Button
          render={<Link href="/contact" />}
          nativeButton={false}
          size="lg"
          variant="outline"
          className="h-12 flex-1 rounded-full border-2 border-primary/20 bg-primary/5 text-base font-semibold text-primary transition-all hover:-translate-y-0.5 hover:bg-primary/10 sm:h-14">
          <Zap className="mr-2 h-5 w-5" />
          Tư vấn
        </Button>
      </div>
    </div>
  );
}
