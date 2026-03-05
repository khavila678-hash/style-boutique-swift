export type Gender = 'men' | 'women' | 'unisex';
export type Season = 'summer' | 'winter';
export type Size = 'S' | 'M' | 'L' | 'XL';

export interface Product {
  id: string;
  name: string;
  category: string;
  gender: Gender;
  season: Season;
  price: number;
  quality: number;
  sizes: Size[];
  imageUrl: string;
  stock: number;
  description: string;
}

export interface CartItem {
  product: Product;
  size: Size;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalPrice: number;
  couponUsed?: string;
  discountPercent?: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  timestamp: Date;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  active: boolean;
}

export type UserRole = 'owner' | 'user';

export interface User {
  email: string;
  role: UserRole;
}
