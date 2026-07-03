"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  mainImage: string;
  gallery?: string[];
  productName: string;
}

export function ProductGallery({
  mainImage,
  gallery = [],
  productName,
}: ProductGalleryProps) {
  const allImages = [mainImage, ...gallery];
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-white">
        <Image
          src={allImages[activeIndex] || "/Image/placeholder.png"}
          alt={productName}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain p-8 transition-opacity duration-300"
          priority
          loading="eager"
          fetchPriority="high"
        />
      </div>

      {/* Thumbnails */}
      {allImages.length > 1 && (
        <div className="grid grid-cols-4 gap-4 sm:grid-cols-5 md:grid-cols-6">
          {allImages.map((image, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "relative aspect-square overflow-hidden rounded-xl bg-white transition-all",
                activeIndex === idx
                  ? "ring-2 ring-primary ring-offset-2 dark:ring-offset-slate-950"
                  : "opacity-70 hover:opacity-100",
              )}>
              <Image
                src={image}
                alt={`${productName} thumbnail ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 25vw, 16vw"
                className="object-contain p-2"
                loading="eager"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
