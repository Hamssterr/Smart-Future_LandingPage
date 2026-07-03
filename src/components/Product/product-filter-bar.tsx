import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ProductFilterBarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (status: string) => void;
  priceFilter: string;
  setPriceFilter: (price: string) => void;
  brandFilter: string;
  setBrandFilter: (brand: string) => void;
}

export function ProductFilterBar({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  priceFilter,
  setPriceFilter,
  brandFilter,
  setBrandFilter,
}: ProductFilterBarProps) {
  const sortFeature = [
    { label: "Tất cả", value: "all" },
    { label: "Nổi bật", value: "featured" },
    { label: "Bán chạy nhất", value: "best-seller" },
    { label: "Mới nhất", value: "new-arrival" },
  ];

  const sortPrice = [
    { label: "All Prices", value: "all" },
    { label: "Under $100", value: "under-100" },
    { label: "$100 - $300", value: "100-300" },
    { label: "$300 - $600", value: "300-600" },
    { label: "Above $600", value: "above-600" },
  ];

  const sortBrands = [
    { label: "All Brands", value: "all" },
    { label: "Apple", value: "apple" },
    { label: "Samsung", value: "samsung" },
    { label: "Sony", value: "sony" },
    { label: "Xiaomi", value: "xiaomi" },
    { label: "Huawei", value: "huawei" },
    { label: "Garmin", value: "garmin" },
    { label: "Oppo", value: "oppo" },
    { label: "Nokia", value: "nokia" },
  ];
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border/50 bg-card p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      {/* Search Input */}
      <div className="relative flex-1 md:max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Tìm kiếm sản phẩm...."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-10 w-full rounded-full bg-transparent pl-10 pr-4"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-1 flex-col gap-3 sm:flex-row md:justify-end">
        {/* Status Filter */}
        <Select
          value={statusFilter === "all" ? "" : statusFilter}
          onValueChange={(value) => setStatusFilter(value || "all")}>
          <SelectTrigger className="h-10 w-full rounded-full sm:w-[160px]">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {sortFeature.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Brand Filter */}
        <Select
          value={brandFilter === "all" ? "" : brandFilter}
          onValueChange={(value) => setBrandFilter(value || "all")}>
          <SelectTrigger className="h-10 w-full rounded-full sm:w-[140px]">
            <SelectValue placeholder="Thương hiệu" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {sortBrands.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Price Filter */}
        <Select
          value={priceFilter === "all" ? "" : priceFilter}
          onValueChange={(value) => setPriceFilter(value || "all")}>
          <SelectTrigger className="h-10 w-full rounded-full sm:w-[160px]">
            <SelectValue placeholder="Giá" />
          </SelectTrigger>
          <SelectContent alignItemWithTrigger={false}>
            {sortPrice.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
