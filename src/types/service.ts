export interface ServicePrice {
  id: string;
  name: string;
  description: string;
  price: number;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  prices: ServicePrice[];
}
