import { CheckCircle2 } from "lucide-react";
import { Product } from "@/types/product";

interface ProductDetailsProps {
  product: Product;
}

export function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div className="lg:col-span-2">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        Giới thiệu sản phẩm
      </h2>
      <div className="prose prose-lg prose-slate max-w-none dark:prose-invert">
        <p className="leading-loose text-slate-600 dark:text-slate-300">
          {product.description}
        </p>
      </div>

      <h2 className="mb-8 mt-16 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
        Đặc điểm nổi bật
      </h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {product.features.map((feature, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">
              {feature.title}
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
