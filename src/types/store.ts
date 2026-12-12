export type NavPage = 'home' | 'shop' | 'about' | 'contact' | 'track' | 'account';

export type CategorySlug =
  | 'all'
  | 'helmet'
  | 'mobile'
  | 'bike-car-parts'
  | 'mobil'
  | 'other-accessories'
  | 'tools-equipment';

export interface CategoryItem {
  id: Exclude<CategorySlug, 'all'>;
  name: string;
  countLabel: string;
  visualType: 'image' | 'oil-svg' | 'sprocket-svg' | 'tools-svg';
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategorySlug, 'all'>;
  categoryLabel: string;
  price: number;
  rating: number;
  reviews: number;
  image?: string;
  visualFallback?: 'oil-svg' | 'sprocket-svg' | 'tools-svg';
  featured?: boolean;
  sku: string;
  brand: string;
  inStock: boolean;
  compatibility: string;
  description: string;
  specs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  phone: string;
  address: string;
  items: { name: string; quantity: number; price: number }[];
  total: number;
  statusStep: number; // 0: Placed, 1: Packed, 2: Shipped, 3: Out for Delivery, 4: Delivered
  estimatedDelivery: string;
  isDemo?: boolean;
}
