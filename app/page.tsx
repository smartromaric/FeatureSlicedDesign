/**
 * Page d'accueil
 * Démontre l'utilisation de plusieurs features
 */

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold mb-4 text-center">
          Feature-Sliced Design
        </h1>
        <p className="text-xl text-gray-600 mb-12 text-center">
          Exemple de projet avec 3 features isolées
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            href="/blog"
            className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">📝 Blog</h2>
            <p className="text-gray-600">
              Feature Blog isolée avec articles, API, hooks et composants
            </p>
          </Link>

          <Link
            href="/shop"
            className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">🛍️ Shop</h2>
            <p className="text-gray-600">
              Feature Shop isolée avec produits, panier et logique métier
            </p>
          </Link>

          <Link
            href="/auth/login"
            className="block p-6 bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold mb-2">🔐 Auth</h2>
            <p className="text-gray-600">
              Feature Auth isolée avec login, register et gestion de session
            </p>
          </Link>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">💡 Points clés FSD :</h3>
          <ul className="space-y-2 text-sm">
            <li>✅ Chaque feature est <strong>isolée</strong> et indépendante</li>
            <li>✅ Features peuvent être développées <strong>en parallèle</strong></li>
            <li>✅ Code organisé par <strong>domaine métier</strong></li>
            <li>✅ Facile d'ajouter de <strong>nouvelles features</strong></li>
            <li>✅ Features <strong>réutilisables</strong> dans d'autres projets</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
