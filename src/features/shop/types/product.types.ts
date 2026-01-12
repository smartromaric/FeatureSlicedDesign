/**
 * Types pour le domaine Shop
 */

import { BaseEntity } from '@/shared/types/common.types';

export interface Product extends BaseEntity {
  name: string;
  price: number;
  description: string;
  image?: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
