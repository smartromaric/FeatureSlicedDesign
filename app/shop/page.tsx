/**
 * Page : Shop
 * Utilise la feature shop
 */

'use client';

import { useShop, ProductCard } from '@/features/shop';

export default function ShopPage() {
  const { products, loading, error, addToCart, cart, getTotalPrice } = useShop();

  if (loading) return <div className="p-8">Chargement...</div>;
  if (error) return <div className="p-8 text-red-500">Erreur: {error}</div>;

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold">Boutique</h1>
          <div className="bg-white p-4 rounded-lg shadow">
            <p className="text-sm text-gray-600">Panier</p>
            <p className="text-2xl font-bold">{cart.length} article(s)</p>
            <p className="text-lg text-green-600">Total: ${getTotalPrice().toFixed(2)}</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))}
        </div>
      </div>
    </main>
  );
}
