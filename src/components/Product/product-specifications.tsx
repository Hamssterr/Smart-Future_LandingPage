import { Info } from "lucide-react";
import { Product } from "@/types/product";

interface ProductSpecificationsProps {
  product: Product;
}

export function ProductSpecifications({ product }: ProductSpecificationsProps) {
  return (
    <div>
      <div className="sticky top-32 rounded-3xl border border-slate-200 bg-slate-100/50 p-8 dark:border-slate-800 dark:bg-slate-900/50">
        <div className="mb-6 flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
          <Info className="h-5 w-5 text-primary" />
          Thông số kỹ thuật
        </div>
        <ul className="divide-y divide-slate-200 dark:divide-slate-800">
          {product.specifications.map((spec, idx) => (
            <li key={idx} className="flex justify-between py-4">
              <span className="text-slate-500 dark:text-slate-400">
                {spec.label}
              </span>
              <span className="font-medium text-slate-900 dark:text-white text-right max-w-[60%]">
                {spec.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
