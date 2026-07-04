import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="w-full bg-card border-t border-border/60 pt-12 pb-8 px-4">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Block 1 */}
        <div className="flex flex-col space-y-4 lg:col-span-5">
          <Link href="/" className="text-xl font-bold tracking-tight">
            smart<span className="text-primary">FUTURE</span>
          </Link>
          <p className="text-sm text-muted-foreground font-medium leading-relaxed max-w-md">
            Công nghệ thông minh được thiết kế để đơn giản hóa cuộc sống và nâng
            cao trải nghiệm mỗi ngày.
          </p>
        </div>

        {/* Block 2 */}
        <div className="flex flex-col space-y-4 lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-wider text-foreground">
            Về chúng tôi
          </p>
          <div className="flex flex-col space-y-2.5 text-sm font-medium text-muted-foreground">
            <Link
              href="/contact"
              className="hover:text-primary transition-colors">
              Liên hệ
            </Link>
            <Link
              href="/product"
              className="hover:text-primary transition-colors">
              Sản phẩm
            </Link>
            <Link
              href="/services"
              className="hover:text-primary transition-colors">
              Dịch vụ
            </Link>
          </div>
        </div>

        {/* Block 3 */}
        <div className="flex flex-col space-y-4 lg:col-span-2">
          <p className="text-sm font-bold uppercase tracking-wider text-foreground">
            Dịch vụ
          </p>
          <div className="flex flex-col space-y-2.5 text-sm font-medium text-muted-foreground">
            <p className="hover:text-primary transition-colors">
              Bảo hành 24/7
            </p>

            <p className="hover:text-primary transition-colors">
              Sửa chữa chính hãng
            </p>
            <p className="hover:text-primary transition-colors">
              Tư vấn sản phẩm và dịch vụ
            </p>
          </div>
        </div>

        {/* Block 4 */}
        <div className="flex flex-col space-y-4 lg:col-span-3">
          <p className="text-sm font-bold uppercase tracking-wider text-foreground">
            Newsletter
          </p>
          <div className="flex flex-col space-y-3">
            <p className="text-xs md:text-sm font-medium text-muted-foreground leading-relaxed">
              Cập nhật tin tức, sản phẩm mới và ưu đãi mới nhất từ chúng tôi.
            </p>
            <div className="flex w-full max-w-sm items-center space-x-2">
              <Input
                type="email"
                placeholder="Email của bạn..."
                className="rounded-xl h-9 text-xs"
              />
              <Button
                type="submit"
                size="icon"
                className="h-9 w-9 rounded-xl bg-primary hover:bg-primary-dark cursor-pointer">
                <Mail className="h-4 w-4 text-white" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-border/40 mt-12 pt-6 text-center">
        <p className="text-xs text-muted-foreground/60 font-medium">
          &copy; {new Date().getFullYear()} Hamssterr System. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};
