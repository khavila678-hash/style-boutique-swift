import { Product, Coupon } from '@/types';

import menSummer1 from '@/assets/products/men-summer-1.jpg';
import menSummer2 from '@/assets/products/men-summer-2.jpg';
import menWinter1 from '@/assets/products/men-winter-1.jpg';
import womenSummer1 from '@/assets/products/women-summer-1.jpg';
import womenSummer2 from '@/assets/products/women-summer-2.jpg';
import womenWinter1 from '@/assets/products/women-winter-1.jpg';
import unisexSummer1 from '@/assets/products/unisex-summer-1.jpg';
import unisexWinter1 from '@/assets/products/unisex-winter-1.jpg';

export const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Essential Cotton Tee',
    category: 'T-Shirts',
    gender: 'men',
    season: 'summer',
    price: 39.99,
    quality: 4.5,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: menSummer1,
    stock: 50,
    description: 'A perfectly cut cotton t-shirt in crisp white. Made from premium organic cotton for all-day comfort.',
  },
  {
    id: '2',
    name: 'Navy Polo & Chinos',
    category: 'Polo Shirts',
    gender: 'men',
    season: 'summer',
    price: 89.99,
    quality: 4.7,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: menSummer2,
    stock: 35,
    description: 'Classic navy polo paired with tailored chinos. Perfect for smart casual occasions.',
  },
  {
    id: '3',
    name: 'Wool Overcoat',
    category: 'Coats',
    gender: 'men',
    season: 'winter',
    price: 299.99,
    quality: 4.9,
    sizes: ['M', 'L', 'XL'],
    imageUrl: menWinter1,
    stock: 20,
    description: 'Luxurious wool blend overcoat with a textured scarf. Timeless elegance for the colder months.',
  },
  {
    id: '4',
    name: 'Floral Maxi Dress',
    category: 'Dresses',
    gender: 'women',
    season: 'summer',
    price: 129.99,
    quality: 4.8,
    sizes: ['S', 'M', 'L'],
    imageUrl: womenSummer1,
    stock: 25,
    description: 'A flowing floral maxi dress with balloon sleeves. Effortlessly romantic for warm days.',
  },
  {
    id: '5',
    name: 'Linen Blouse Set',
    category: 'Sets',
    gender: 'women',
    season: 'summer',
    price: 149.99,
    quality: 4.6,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: womenSummer2,
    stock: 30,
    description: 'Relaxed linen blouse with matching wide-leg pants. The perfect summer co-ord set.',
  },
  {
    id: '6',
    name: 'Camel Wool Coat',
    category: 'Coats',
    gender: 'women',
    season: 'winter',
    price: 349.99,
    quality: 4.9,
    sizes: ['S', 'M', 'L'],
    imageUrl: womenWinter1,
    stock: 15,
    description: 'A beautifully tailored camel coat with turtleneck sweater. Warmth meets sophistication.',
  },
  {
    id: '7',
    name: 'Sage Oversized Hoodie',
    category: 'Hoodies',
    gender: 'unisex',
    season: 'summer',
    price: 79.99,
    quality: 4.4,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: unisexSummer1,
    stock: 60,
    description: 'An oversized hoodie in muted sage green. Premium heavyweight cotton for that relaxed streetwear look.',
  },
  {
    id: '8',
    name: 'Black Puffer Jacket',
    category: 'Jackets',
    gender: 'unisex',
    season: 'winter',
    price: 199.99,
    quality: 4.7,
    sizes: ['S', 'M', 'L', 'XL'],
    imageUrl: unisexWinter1,
    stock: 40,
    description: 'A minimalist black puffer jacket. Water-resistant with recycled fill for eco-conscious warmth.',
  },
];

export const sampleCoupons: Coupon[] = [
  { code: 'WELCOME10', discountPercent: 10, active: true },
  { code: 'SUMMER20', discountPercent: 20, active: true },
  { code: 'VIP30', discountPercent: 30, active: false },
];
