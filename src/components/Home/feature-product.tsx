import { ProductCard } from "@/components/Product/product-card";
import { products } from "../../../public/data/product";

export function FeatureProduct() {
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 6);

  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32 dark:bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center mb-16 sm:mb-20">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-foreground">
            Sản phẩm nổi bật
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-muted-foreground">
            Khám phá những sản phẩm công nghệ thông minh và thiết bị hỗ trợ
          </p>
        </div>

        {/* Product Grid */}
        <div className="mx-auto grid max-w-sm grid-cols-2 gap-x-8 gap-y-12 sm:max-w-none md:grid-cols-3 xl:grid-cols-6">
          {featuredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
