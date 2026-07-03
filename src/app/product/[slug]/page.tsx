import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { products } from "../../../../public/data/product";
import { brands } from "@/types/brand";
import { BackButton } from "@/components/back-button";
import { ProductGallery } from "@/components/Product/product-gallery";
import { formatCategory } from "@/lib/helper";
import { ProductGrid } from "@/components/Product/product-grid";
import { ProductInfo } from "@/components/Product/product-info";
import { ProductDetails } from "@/components/Product/product-details";
import { ProductSpecifications } from "@/components/Product/product-specifications";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const product = products.find((p) => p.slug === resolvedParams.slug);

  if (!product) {
    return {
      title: "Product Not Found",
      description: "The product you are looking for does not exist.",
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [
        {
          url: product.image,
          width: 800,
          height: 600,
          alt: product.name,
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.shortDescription,
      images: [product.image],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const brand = brands.find((b) => b.id === product.brandId);

  // Get related products (same category, max 5)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 5);

  return (
    <main className="min-h-screen bg-slate-50 pb-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 lg:px-8 lg:pt-32">
        <BackButton />

        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Gallery */}
          <div>
            <ProductGallery
              mainImage={product.image}
              gallery={product.gallery}
              productName={product.name}
            />
          </div>

          {/* Right: Product Info */}
          <ProductInfo product={product} brand={brand} />
        </div>

        {/* Details Section */}
        <div className="mt-24 grid grid-cols-1 gap-16 lg:grid-cols-3">
          {/* Main Description */}
          <ProductDetails product={product} />

          {/* Specifications Sidebar */}
          <ProductSpecifications product={product} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="mb-10 flex items-center justify-between border-t border-slate-200 pt-16 dark:border-slate-800">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Similar Products
              </h2>
              <Link
                href="/product"
                className="text-sm font-medium text-primary hover:underline">
                View all in {formatCategory(product.category)}
              </Link>
            </div>

            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </main>
  );
}
