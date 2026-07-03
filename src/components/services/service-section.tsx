"use client";

import { useState } from "react";
import { ServiceCategory } from "@/types/service";
import { serviceCategories } from "../../../public/data/services";
import { ServiceGrid } from "./service-grid";
import { ServicePriceModal } from "./service-price-modal";

export function ServiceSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory | null>(null);

  const handleCloseModal = () => {
    setSelectedCategory(null);
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
      <div className="mb-14 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl dark:text-white">
          Dịch vụ sửa chữa và Bảo Hành
        </h1>
      </div>

      <ServiceGrid
        categories={serviceCategories}
        onSelectCategory={setSelectedCategory}
      />

      <ServicePriceModal
        isOpen={!!selectedCategory}
        onClose={handleCloseModal}
        category={selectedCategory}
      />
    </section>
  );
}
