"use client";

import React, { useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Brand, brands } from "@/types/brand";

export function BrandCarousel() {
  return (
    <section className="relative overflow-hidden bg-background py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Smart Technology Future
          </span>

          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Trusted Technology Brands
          </h2>

          <p className="mt-4 text-base leading-7 text-muted-foreground sm:text-lg">
            Explore smart devices and innovations from the world&apos;s leading
            technology companies.
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[
            Autoplay({
              delay: 1800,
              stopOnInteraction: false,
              stopOnMouseEnter: true,
            }),
          ]}
          className="w-full">
          <CarouselContent className="-ml-4 pt-2">
            {[...brands, ...brands].map((brand, index) => (
              <CarouselItem
                key={`${brand.id}-${index}`}
                className="basis-1/2 pl-4 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6">
                <BrandCard brand={brand} />
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}

function BrandCard({ brand }: { brand: Brand }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const content = (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex h-36 flex-col items-center justify-center overflow-hidden rounded-3xl border border-border/70 bg-white p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 dark:bg-slate-950">
      {/* Moving Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100"
        style={{
          background: `radial-gradient(150px circle at ${position.x}px ${position.y}px, hsl(var(--primary) / 0.15), transparent 100%)`,
        }}
      />

      <div className="relative z-10 h-10 w-28 transition-all duration-300 group-hover:scale-105">
        <Image
          src={brand.logo}
          alt={`${brand.name} logo`}
          fill
          sizes="112px"
          className="object-contain opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0"
        />
      </div>

      <p className="relative z-10 mt-5 text-sm font-medium text-muted-foreground transition-colors duration-300 group-hover:text-foreground">
        {brand.name}
      </p>
    </div>
  );

  if (!brand.website) return content;

  return (
    <Link
      href={`/product?brand=${brand.slug}`}
      className="block"
      aria-label={`View ${brand.name} products`}>
      {content}
    </Link>
  );
}
