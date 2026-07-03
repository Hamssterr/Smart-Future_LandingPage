export type NewsCategory =
  | "technology"
  | "promotion"
  | "product-launch"
  | "guide";

export interface News {
  id: string;
  slug: string;
  title: string;
  shortDescription?: string;
  image: string;
  category: NewsCategory;
  publishedAt: string;
  isLatest?: boolean;
  isPromotion?: boolean;
}

export const mockNews: News[] = [
  {
    id: "news-1",
    slug: "apple-intelligence-launch",
    title:
      "Apple introduces Apple Intelligence, the personal intelligence system that puts powerful generative models at the core of your devices.",
    shortDescription:
      "A massive leap forward in how you interact with your Apple devices.",
    image: "/Image/hero-section.png",
    category: "product-launch",
    publishedAt: "2026-07-01T10:00:00Z",
    isLatest: true,
  },
  {
    id: "news-2",
    slug: "summer-sale-2026",
    title:
      "Summer Sale 2026: Get up to 40% off on all Smart Home devices and accessories.",
    image: "/Image/my-sony.webp",
    category: "promotion",
    publishedAt: "2026-06-28T08:00:00Z",
    isPromotion: true,
  },
  {
    id: "news-3",
    slug: "future-of-wearables",
    title: "The Future of Wearables: How AI is transforming health tracking.",
    image: "/Image/sony-sale.webp",
    category: "technology",
    publishedAt: "2026-06-25T14:30:00Z",
  },
  {
    id: "news-4",
    slug: "ultimate-smart-home-guide",
    title: "The Ultimate Guide to setting up your first Smart Home ecosystem.",
    image: "/Image/my-sony-2.webp",
    category: "guide",
    publishedAt: "2026-06-20T09:15:00Z",
  },
];
