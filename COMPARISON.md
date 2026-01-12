# 📊 Comparaison : Avec vs Sans Feature-Sliced Design

## 🎯 Scénario : Application E-commerce

### ❌ Sans FSD (Structure classique)

```
src/
├── components/
│   ├── ProductCard.tsx        # Composant produit
│   ├── CartItem.tsx           # Composant panier
│   ├── OrderCard.tsx          # Composant commande
│   └── LoginForm.tsx          # Formulaire login
├── hooks/
│   ├── useProducts.ts         # Hook produits
│   ├── useCart.ts             # Hook panier
│   ├── useOrders.ts           # Hook commandes
│   └── useAuth.ts             # Hook auth
├── api/
│   ├── productsApi.ts         # API produits
│   ├── cartApi.ts             # API panier
│   ├── ordersApi.ts           # API commandes
│   └── authApi.ts             # API auth
└── types/
    ├── product.types.ts
    ├── cart.types.ts
    ├── order.types.ts
    └── auth.types.ts
```

**Problèmes :**
- ❌ Difficile de trouver tous les fichiers liés aux produits
- ❌ Risque de conflits Git (plusieurs devs modifient les mêmes dossiers)
- ❌ Difficile de réutiliser une feature complète
- ❌ Code review compliqué (fichiers dispersés)

### ✅ Avec FSD (Structure Feature-Sliced)

```
src/
├── features/
│   ├── products/              # Feature Produits
│   │   ├── api/
│   │   │   └── productsApi.ts
│   │   ├── components/
│   │   │   └── ProductCard/
│   │   ├── hooks/
│   │   │   └── useProducts.ts
│   │   ├── types/
│   │   │   └── product.types.ts
│   │   └── index.ts           # API publique
│   │
│   ├── cart/                  # Feature Panier
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── index.ts
│   │
│   ├── orders/                # Feature Commandes
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── types/
│   │   └── index.ts
│   │
│   └── auth/                  # Feature Auth
│       ├── api/
│       ├── components/
│       ├── hooks/
│       ├── types/
│       └── index.ts
│
└── shared/                    # Code partagé
    ├── api/
    ├── components/
    └── types/
```

**Avantages :**
- ✅ Tout le code des produits est dans `features/products/`
- ✅ Pas de conflits (features isolées)
- ✅ Facile de réutiliser une feature complète
- ✅ Code review par feature (plus simple)

---

## 🔄 Scénario : Développement en équipe

### Sans FSD

**Équipe :**
- Dev A : Travaille sur les produits
- Dev B : Travaille sur le panier
- Dev C : Travaille sur les commandes

**Problèmes :**
```
components/
  ProductCard.tsx     ← Dev A modifie
  CartItem.tsx        ← Dev B modifie
  OrderCard.tsx       ← Dev C modifie
hooks/
  useProducts.ts      ← Dev A modifie
  useCart.ts          ← Dev B modifie
  useOrders.ts        ← Dev C modifie
```

- ❌ Conflits Git fréquents (même dossier)
- ❌ Difficile de savoir qui travaille sur quoi
- ❌ Code review compliqué

### Avec FSD

**Équipe :**
- Dev A : Travaille sur `features/products/`
- Dev B : Travaille sur `features/cart/`
- Dev C : Travaille sur `features/orders/`

**Avantages :**
```
features/
  products/           ← Dev A travaille ici (isolé)
  cart/               ← Dev B travaille ici (isolé)
  orders/             ← Dev C travaille ici (isolé)
```

- ✅ Pas de conflits (dossiers séparés)
- ✅ Chaque dev sait où travailler
- ✅ Code review par feature

---

## 📈 Scénario : Ajouter une nouvelle feature

### Sans FSD

**Ajouter feature "Wishlist" (liste de souhaits) :**

```
components/
  WishlistItem.tsx    ← Nouveau fichier
hooks/
  useWishlist.ts      ← Nouveau fichier
api/
  wishlistApi.ts      ← Nouveau fichier
types/
  wishlist.types.ts  ← Nouveau fichier
```

**Problèmes :**
- ❌ Fichiers dispersés dans plusieurs dossiers
- ❌ Difficile de voir que c'est une feature complète
- ❌ Risque d'oublier un fichier

### Avec FSD

**Ajouter feature "Wishlist" :**

```
features/
  wishlist/           ← Nouveau dossier
    api/
    components/
    hooks/
    types/
    index.ts
```

**Avantages :**
- ✅ Tout au même endroit
- ✅ Feature complète et isolée
- ✅ Facile de voir ce qui appartient à la feature

---

## 🎯 Scénario : Réutiliser une feature

### Sans FSD

**Réutiliser la feature "Auth" dans un autre projet :**

1. Chercher tous les fichiers liés à l'auth
2. Copier `LoginForm.tsx` depuis `components/`
3. Copier `useAuth.ts` depuis `hooks/`
4. Copier `authApi.ts` depuis `api/`
5. Copier `auth.types.ts` depuis `types/`
6. Vérifier les dépendances...

**Problèmes :**
- ❌ Fichiers dispersés
- ❌ Risque d'oublier un fichier
- ❌ Dépendances difficiles à gérer

### Avec FSD

**Réutiliser la feature "Auth" :**

```
# Copier simplement le dossier
cp -r features/auth/ nouveau-projet/features/auth/

# Utiliser directement
import { useAuth, LoginForm } from '@/features/auth';
```

**Avantages :**
- ✅ Un seul dossier à copier
- ✅ Feature complète et autonome
- ✅ API publique via `index.ts`

---

## 💡 Résumé visuel

### Structure classique
```
📁 components/
  📄 ProductCard.tsx
  📄 CartItem.tsx
  📄 OrderCard.tsx
📁 hooks/
  📄 useProducts.ts
  📄 useCart.ts
  📄 useOrders.ts
```

**Problème :** Fichiers dispersés, difficile de voir les features

### Structure FSD
```
📁 features/
  📁 products/        ← Feature complète
    📁 components/
    📁 hooks/
    📁 api/
  📁 cart/           ← Feature complète
    📁 components/
    📁 hooks/
    📁 api/
  📁 orders/         ← Feature complète
    📁 components/
    📁 hooks/
    📁 api/
```

**Avantage :** Features isolées et complètes

---

## 🎓 Conclusion

**Feature-Sliced Design** rend votre code :
- ✅ Plus **organisé** (par domaine métier)
- ✅ Plus **scalable** (facile d'ajouter des features)
- ✅ Plus **collaboratif** (pas de conflits)
- ✅ Plus **réutilisable** (features complètes)

**Utilisez FSD quand vous avez 3+ features distinctes !** 🚀
