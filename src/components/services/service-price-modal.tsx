"use client";

import { ServiceCategory } from "@/types/service";
import { formatPrice } from "@/lib/helper";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ServicePriceModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: ServiceCategory | null;
}

export function ServicePriceModal({
  isOpen,
  onClose,
  category,
}: ServicePriceModalProps) {
  if (!category) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[90vh] w-[95vw] max-w-4xl overflow-y-auto rounded-3xl p-6 sm:max-w-5xl sm:p-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
        <DialogHeader className="mb-6">
          <DialogTitle className="text-2xl font-bold sm:text-3xl">
            {category.title}
          </DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            Bảng giá tham khảo
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-sm sm:text-base">
            <thead className="bg-slate-50 dark:bg-slate-900">
              <tr>
                <th className="px-4 py-3 font-semibold text-slate-900 sm:px-6 dark:text-slate-100">
                  Dịch vụ
                </th>
                <th className="hidden px-4 py-3 font-semibold text-slate-900 sm:table-cell sm:px-6 dark:text-slate-100">
                  Mô tả
                </th>
                <th className="px-4 py-3 text-right font-semibold text-slate-900 sm:px-6 dark:text-slate-100">
                  Giá tham khảo
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {category.prices.map((price) => (
                <tr
                  key={price.id}
                  className="transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-900/50">
                  <td className="px-4 py-4 sm:px-6">
                    <div className="font-medium text-slate-900 dark:text-slate-100">
                      {price.name}
                    </div>
                    {/* Show description on mobile below name */}
                    <div className="mt-1 text-xs text-muted-foreground sm:hidden">
                      {price.description}
                    </div>
                  </td>
                  <td className="hidden px-4 py-4 text-slate-600 sm:table-cell sm:px-6 dark:text-slate-400">
                    {price.description}
                  </td>
                  <td className="px-4 py-4 text-right font-semibold text-primary sm:px-6">
                    {formatPrice(price.price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex justify-end gap-3 sm:gap-4">
          <Button
            variant="outline"
            onClick={onClose}
            className="rounded-full px-6">
            Đóng
          </Button>
          <Button className="rounded-full px-8 shadow-md">
            Liên hệ tư vấn
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
