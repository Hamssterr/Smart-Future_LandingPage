import { BrandCarousel } from "@/components/Home/brand-carousel";
import { FeatureProduct } from "@/components/Home/feature-product";
import { HeroSection } from "@/components/Home/hero-section";
import { NewsSection } from "@/components/Home/news";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Helicorp - Smart Technology for Modern Living",
  description:
    "Explore our curated collection of premium smart technology devices designed for the modern lifestyle. Shop smartphones, wearables, and smart home accessories.",
  openGraph: {
    title: "Helicorp - Smart Technology for Modern Living",
    description:
      "Explore our curated collection of premium smart technology devices designed for the modern lifestyle. Shop smartphones, wearables, and smart home accessories.",
    url: "https://helicorp.com",
    siteName: "Helicorp",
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
