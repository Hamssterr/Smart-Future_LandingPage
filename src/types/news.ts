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
  content: string;
  image: string;
  category: NewsCategory;
  publishedAt: string;
  isLatest?: boolean;
  isPromotion?: boolean;
}
