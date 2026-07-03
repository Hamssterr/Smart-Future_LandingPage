import { ServiceCategory } from "@/types/service";
import { ServiceCard } from "./service-card";

interface ServiceGridProps {
  categories: ServiceCategory[];
  onSelectCategory: (category: ServiceCategory) => void;
}

export function ServiceGrid({
  categories,
  onSelectCategory,
}: ServiceGridProps) {
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-24 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <ServiceCard
          key={category.id}
          category={category}
          onSelect={onSelectCategory}
        />
      ))}
    </div>
  );
}
