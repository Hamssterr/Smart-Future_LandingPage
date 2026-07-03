import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Giỏ hàng | Smart Technology Future",
  description:
    "Xem và quản lý các sản phẩm công nghệ cao cấp trong giỏ hàng của bạn tại Smart Technology Future. Đặt hàng ngay hôm nay!",
  openGraph: {
    title: "Giỏ hàng | Smart Technology Future",
    description:
      "Xem và quản lý các sản phẩm công nghệ cao cấp trong giỏ hàng của bạn tại Smart Technology Future. Đặt hàng ngay hôm nay!",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Giỏ hàng | Smart Technology Future",
    description:
      "Xem và quản lý các sản phẩm công nghệ cao cấp trong giỏ hàng của bạn tại Smart Technology Future. Đặt hàng ngay hôm nay!",
  },
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
