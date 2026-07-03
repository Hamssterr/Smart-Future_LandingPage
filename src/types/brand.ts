export type Brand = {
  id: string;
  slug: string;
  name: string;
  logo: string;
  website?: string;
  description?: string;
};

export const brands: Brand[] = [
  {
    id: "1",
    slug: "apple",
    name: "Apple",
    logo: "/Image/apple.webp",
    website: "https://www.apple.com",
    description: "Premium smart devices and ecosystem products.",
  },
  {
    id: "2",
    slug: "samsung",
    name: "Samsung",
    logo: "/Image/samsung.webp",
    website: "https://www.samsung.com",
    description: "Smartphones, wearables, and smart home technology.",
  },
  {
    id: "3",
    slug: "nokia",
    name: "Nokia",
    logo: "/Image/nokia.webp",
    website: "https://www.google.com",
    description: "AI-powered devices, software, and smart services.",
  },
  {
    id: "4",
    slug: "xiaomi",
    name: "Xiaomi",
    logo: "/Image/xiaomi.webp",
    website: "https://www.mi.com",
    description: "Affordable smart devices and connected products.",
  },
  {
    id: "5",
    slug: "garmin",
    name: "Garmin",
    logo: "/Image/garmin.webp",
    website: "https://www.garmin.com",
    description: "Fitness, health, and GPS wearable technology.",
  },
  {
    id: "6",
    slug: "sony",
    name: "Sony",
    logo: "/Image/sony.webp",
    website: "https://www.sony.com",
    description: "Audio, entertainment, and premium electronics.",
  },
  {
    id: "7",
    slug: "huawei",
    name: "Huawai",
    logo: "/Image/huawei.webp",
    website: "https://www.amazon.com",
    description: "Smart home devices and voice assistant technology.",
  },
  {
    id: "8",
    slug: "oppo",
    name: "Oppo",
    logo: "/Image/oppo.webp",
    website: "https://www.fitbit.com",
    description: "Health tracking and fitness wearable devices.",
  },
];
