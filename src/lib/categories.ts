import type { LucideIcon } from 'lucide-react';
import { Apple, Carrot, Egg, Beef, Warehouse, Sandwich, GlassWater, ShoppingBasket } from 'lucide-react';

export type Category = {
  name: string;
  value: string;
  icon: LucideIcon;
};

export const CATEGORIES: Category[] = [
  { name: 'Fruits', value: 'fruits', icon: Apple },
  { name: 'Vegetables', value: 'vegetables', icon: Carrot },
  { name: 'Dairy & Eggs', value: 'dairy_eggs', icon: Egg },
  { name: 'Meat & Fish', value: 'meat_fish', icon: Beef },
  { name: 'Pantry', value: 'pantry', icon: Warehouse },
  { name: 'Bakery', value: 'bakery', icon: Sandwich },
  { name: 'Beverages', value: 'beverages', icon: GlassWater },
  { name: 'Other', value: 'other', icon: ShoppingBasket },
];
