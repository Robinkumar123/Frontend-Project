export type Category = 'sneakers' | 'apparel' | 'accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: Category;
  price: number;
  originalPrice?: number;
  colorway: string;
  images: string[];
  sizes: string[];
  stock: Record<string, number>; // size -> stock count
  description: string;
  details: string[];
  rating: number;
  reviewCount: number;
  isDrop?: boolean;
  dropEndsAt?: string; // ISO date
  tag?: string;
}

export interface CartLine {
  productId: string;
  size: string;
  qty: number;
}

export interface WishlistLine {
  productId: string;
}

export interface Notification {
  id: string;
  text: string;
  timeAgo: string;
}

export interface OrderStep {
  label: string;
  done: boolean;
}
