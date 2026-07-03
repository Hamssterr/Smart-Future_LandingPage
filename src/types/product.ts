export type ProductCategory =
  | "smartphones"
  | "wearables"
  | "smart-home"
  | "health-tech"
  | "security"
  | "ai-devices"
  | "accessories"
  | "tablets"
  | "laptops"
  | "audio"
  | "gaming"
  | "networking";

export type ProductSpecification = {
  label: string;
  value: string;
};

export type ProductFeature = {
  title: string;
  description: string;
  icon?: string;
};

export interface Product {
  id: string;

  slug: string;

  name: string;

  shortDescription: string;

  description: string;

  brandId: string;

  category: ProductCategory;

  price: number;

  originalPrice?: number;

  rating: number;

  reviewCount: number;

  image: string;

  gallery?: string[];

  isFeatured: boolean;

  isBestSeller: boolean;

  isNewArrival?: boolean;

  specifications: ProductSpecification[];

  features: ProductFeature[];

  createdAt: string;

  updatedAt: string;
}
