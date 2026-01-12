/**
 * API Client pour Shop
 * Feature isolée - Gère uniquement les produits et le panier
 */

import type { Product } from '../types/product.types';

// API publique simple (simulation)
const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Laptop',
    price: 999.99,
    description: 'Ordinateur portable haute performance',
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Smartphone',
    price: 699.99,
    description: 'Smartphone dernière génération',
    inStock: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const shopApi = {
  /**
   * Récupère tous les produits
   */
  getAll: async (): Promise<Product[]> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return MOCK_PRODUCTS;
  },

  /**
   * Récupère un produit par ID
   */
  getById: async (id: string): Promise<Product> => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const product = MOCK_PRODUCTS.find((p) => p.id === id);
    if (!product) throw new Error('Product not found');
    return product;
  },
};
