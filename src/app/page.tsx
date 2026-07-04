import { BrandCarousel } from "@/components/Home/brand-carousel";
import { FeatureProduct } from "@/components/Home/feature-product";
import { HeroSection } from "@/components/Home/hero-section";
import { NewsSection } from "@/components/Home/news";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SMARTFUTURE - Công nghệ thông minh cho cuộc sống hiện đại",
  description:
    "Khám phá bộ sưu tập thiết bị công nghệ thông minh cao cấp dành cho phong cách sống hiện đại. Mua sắm điện thoại thông minh, thiết bị đeo và phụ kiện nhà thông minh.",
  openGraph: {
    title: "SMARTFUTURE - Công nghệ thông minh cho cuộc sống hiện đại",
    description:
      "Khám phá bộ sưu tập thiết bị công nghệ thông minh cao cấp dành cho phong cách sống hiện đại. Mua sắm điện thoại thông minh, thiết bị đeo và phụ kiện nhà thông minh.",
    url: "https://helicorp.com",
    siteName: "SMARTFUTURE",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="">
      <HeroSection />
      <BrandCarousel />
      <FeatureProduct />
      <NewsSection />
    </div>
  );
}
