/**
 * Composant ProductCard
 * Feature Shop - Composant isolé
 */

'use client';

import type { Product } from '../../types/product.types';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  return (
    <div className="p-6 border rounded-lg shadow-sm hover:shadow-md transition-shadow bg-white">
      <h3 className="text-xl font-semibold mb-2 text-gray-900">{product.name}</h3>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-green-600">
          ${product.price.toFixed(2)}
        </span>
        <span
          className={`px-3 py-1 text-sm rounded ${
            product.inStock
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {product.inStock ? 'En stock' : 'Rupture'}
        </span>
      </div>
      {onAddToCart && product.inStock && (
        <button
          onClick={() => onAddToCart(product)}
          className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Ajouter au panier
        </button>
      )}
    </div>
  );
};
