import Image from "next/image";
import { ServiceCategory } from "@/types/service";
import { ChevronRight } from "lucide-react";

interface ServiceCardProps {
  category: ServiceCategory;
  onSelect: (category: ServiceCategory) => void;
}

export function ServiceCard({ category, onSelect }: ServiceCardProps) {
  return (
    <div className="group flex flex-col items-center text-center">
      <div className="relative mb-6 flex aspect-square w-full max-w-[280px] items-center justify-center transition-transform duration-500 ease-out group-hover:-translate-y-3">
        {/* Placeholder for the product image, simulating a floating effect */}
        <Image
          src={category.image}
          alt={category.title}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 280px"
          priority
          loading="eager"
          fetchPriority="high"
        />
      </div>

      <h3 className="mb-3 text-2xl font-semibold tracking-tight text-slate-800 dark:text-slate-100">
        {category.title}
      </h3>

      <p className="mb-6 max-w-[280px] text-base leading-relaxed text-slate-500 dark:text-slate-400">
        {category.description}
      </p>

      <button
        onClick={() => onSelect(category)}
        className="group/link flex items-center gap-1 text-base font-medium text-[#0066cc] hover:underline dark:text-[#2997ff]">
        Xem bảng giá tham khảo
        <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
      </button>
    </div>
  );
}
