"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/use-cart-store";
import { formatPrice } from "@/lib/helper";
import { Button } from "@/components/ui/button";

export default function CartPage() {
  const [isMounted, setIsMounted] = useState(false);

  const { items, removeItem, updateQuantity, clearCart, getTotalPrice } =
    useCartStore();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleCheckout = () => {
    toast.success("Tính năng sẽ sớm được phát triển!", {
      description:
        "Cảm ơn bạn đã tin tưởng mua sắm tại Smart Technology Future.",
    });
    clearCart();
  };

  // Prevent hydration mismatch
  if (!isMounted) {
    return (
      <main className="min-h-screen bg-slate-50 pt-24 pb-24 dark:bg-slate-950 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Giỏ hàng của bạn
          </h1>
          <div className="mt-12 flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent"></div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50 pt-24 pb-24 dark:bg-slate-950 sm:pt-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="mb-12 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Giỏ hàng của bạn
        </h1>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[2.5rem] bg-white px-4 py-24 shadow-sm border border-slate-100 text-center dark:border-slate-800 dark:bg-slate-900/50">
            <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
              <ShoppingBag className="h-10 w-10 text-slate-400 dark:text-slate-500" />
            </div>
            <h2 className="mb-2 text-2xl font-semibold text-slate-900 dark:text-white">
              Giỏ hàng trống
            </h2>
            <p className="mb-8 text-slate-500 dark:text-slate-400">
              Bạn chưa có sản phẩm nào trong giỏ hàng.
            </p>
            <Button
              render={<Link href="/product" />}
              nativeButton={false}
              size="lg"
              className="rounded-full">
              Tiếp tục mua sắm
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column - Cart Items */}
            <div className="lg:col-span-8 space-y-6">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.selectedColor || "default"}`}
                  className="flex flex-col gap-6 rounded-[2rem] bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/50">
                  {/* Product Image */}
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-contain p-2"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex flex-1 flex-col justify-center">
                    <Link
                      href={`/product/${item.id}`}
                      className="text-lg font-bold text-slate-900 hover:text-primary dark:text-white dark:hover:text-primary">
                      {item.name}
                    </Link>
                    {item.selectedColor && (
                      <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Màu sắc:{" "}
                        <span className="font-medium text-slate-700 dark:text-slate-300">
                          {item.selectedColor}
                        </span>
                      </p>
                    )}
                    <div className="mt-2 text-lg font-bold text-primary">
                      {formatPrice(item.price)}
                    </div>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex items-center justify-between sm:flex-col sm:items-end sm:gap-4">
                    <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-1 dark:border-slate-800 dark:bg-slate-950">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1,
                            item.selectedColor,
                          )
                        }
                        disabled={item.quantity <= 1}>
                        <Minus className="h-4 w-4" />
                      </Button>
                      <span className="w-8 text-center text-sm font-semibold text-slate-900 dark:text-white">
                        {item.quantity}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1,
                            item.selectedColor,
                          )
                        }>
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                      onClick={() => removeItem(item.id, item.selectedColor)}>
                      <Trash2 className="mr-2 h-4 w-4" />
                      Xóa
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 rounded-[2.5rem] border border-slate-100 bg-white p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:border-slate-800 dark:bg-slate-900/50">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                  Tóm tắt đơn hàng
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Tạm tính</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {formatPrice(getTotalPrice())}
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400">
                    <span>Phí vận chuyển</span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      Miễn phí
                    </span>
                  </div>

                  <div className="my-6 border-t border-slate-100 dark:border-slate-800"></div>

                  <div className="flex justify-between items-end">
                    <span className="text-lg font-semibold text-slate-900 dark:text-white">
                      Tổng cộng
                    </span>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(getTotalPrice())}
                    </span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="mt-8 w-full rounded-full h-14 text-base font-semibold shadow-lg shadow-primary/25"
                  onClick={handleCheckout}>
                  Thanh toán ngay
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>

                <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
                  Thuế và phí vận chuyển sẽ được tính (nếu có) tại bước thanh
                  toán.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
