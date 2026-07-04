"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import { Menu, ShoppingCart } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./theme-toggle";
import { useCartStore } from "@/store/use-cart-store";

const navItems = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản phẩm", href: "/product" },
  { label: "Dịch vụ", href: "/services" },
  { label: "Liên hệ", href: "/contact" },
];

export const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const totalItems = useCartStore((state) => state.getTotalItems());

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex flex-1 items-center">
          <Link href="/" className="text-xl font-bold tracking-tight">
            smart<span className="text-primary">FUTURE</span>
          </Link>
        </div>
        {/* Menu content */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`relative text-base font-medium transition-all duration-300 ease-in-out hover:text-primary hover:translate-y-[-2px] ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary rounded-full animate-in fade-in zoom-in-95 duration-300"></span>
                )}
              </Link>
            );
          })}
        </div>
        {/* Right side */}
        <div className="flex flex-1 items-center gap-2 justify-end">
          {/* Cart Icon */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push("/cart")}
              className="relative rounded-full">
              <ShoppingCart className="h-5 w-5 text-slate-700 transition-colors dark:text-primary" />
              <span className="sr-only">Giỏ hàng</span>
            </Button>
            {isMounted && totalItems > 0 && (
              <span className="pointer-events-none absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground shadow-sm">
                {totalItems}
              </span>
            )}
          </div>
          <ThemeToggle />
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger render={<Button variant="ghost" size="icon" />}>
                <Menu className="h-6 w-6" />
              </SheetTrigger>
              <SheetContent side="right" className="h-full flex flex-col">
                <SheetHeader>
                  <SheetTitle className="text-left">Navigation</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col flex-1 mt-8 justify-between">
                  <div className="flex flex-col space-y-4 items-center">
                    {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="w-full text-center text-lg font-medium text-muted-foreground py-2 rounded-md transition-all duration-200 hover:text-primary hover:bg-primary/10">
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};
