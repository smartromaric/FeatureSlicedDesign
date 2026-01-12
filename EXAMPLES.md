# 💡 Exemples Concrets - Feature-Sliced Design

## 🎯 Les 3 Features du Projet

Ce projet contient 3 features pour démontrer FSD :

### 1. Feature Blog 📝

**Domaine métier :** Gestion d'articles de blog

**Structure :**
```
features/blog/
├── api/
│   └── blogApi.ts          # API pour les articles
├── components/
│   └── ArticleCard/        # Composant pour afficher un article
├── hooks/
│   └── useBlog.ts          # Hook pour utiliser le blog
├── types/
│   └── article.types.ts     # Types Article
└── index.ts                # Exports publics
```

**Utilisation :**
```typescript
// Dans une page
import { useBlog, ArticleCard } from '@/features/blog';

function BlogPage() {
  const { articles, loading } = useBlog();
  
  return (
    <div>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
```

**Isolation :**
- ✅ Le code du blog est **isolé** dans `features/blog/`
- ✅ Peut être développé **indépendamment**
- ✅ Peut être **réutilisé** dans d'autres projets

### 2. Feature Shop 🛍️

**Domaine métier :** Boutique en ligne (produits, panier)

**Structure :**
```
features/shop/
├── api/
│   └── shopApi.ts          # API pour les produits
├── components/
│   └── ProductCard/        # Composant pour afficher un produit
├── hooks/
│   └── useShop.ts          # Hook avec logique panier
├── types/
│   └── product.types.ts    # Types Product, CartItem
└── index.ts
```

**Utilisation :**
```typescript
// Dans une page
import { useShop, ProductCard } from '@/features/shop';

function ShopPage() {
  const { products, cart, addToCart, getTotalPrice } = useShop();
  
  return (
    <div>
      <p>Panier: {cart.length} articles</p>
      <p>Total: ${getTotalPrice()}</p>
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onAddToCart={addToCart}
        />
      ))}
    </div>
  );
}
```

**Isolation :**
- ✅ Le code du shop est **isolé** dans `features/shop/`
- ✅ Logique du panier **encapsulée** dans le hook
- ✅ Peut être développé **sans toucher** au blog ou auth

### 3. Feature Auth 🔐

**Domaine métier :** Authentification (login, register)

**Structure :**
```
features/auth/
├── api/
│   └── authApi.ts          # API pour l'authentification
├── components/
│   └── LoginForm/          # Formulaire de connexion
├── hooks/
│   └── useAuth.ts          # Hook pour gérer l'auth
├── types/
│   └── auth.types.ts       # Types User, LoginCredentials
└── index.ts
```

**Utilisation :**
```typescript
// Dans une page
import { useAuth, LoginForm } from '@/features/auth';

function LoginPage() {
  const { login, loading, error } = useAuth();
  
  return (
    <LoginForm 
      onLogin={login} 
      loading={loading} 
      error={error} 
    />
  );
}
```

**Isolation :**
- ✅ Le code d'auth est **isolé** dans `features/auth/`
- ✅ Peut être **réutilisé** dans d'autres projets
- ✅ Pas de dépendance avec blog ou shop

---

## 🔄 Scénario : Développement en équipe

### Sans FSD (Problème)

```
components/
  BlogCard.tsx        ← Dev A modifie
  ProductCard.tsx     ← Dev B modifie
  LoginForm.tsx       ← Dev C modifie
hooks/
  useBlog.ts          ← Dev A modifie
  useProducts.ts      ← Dev B modifie
  useAuth.ts          ← Dev C modifie
```

**Problèmes :**
- ❌ Conflits Git fréquents (même fichier modifié)
- ❌ Difficile de savoir qui travaille sur quoi
- ❌ Code review compliqué (fichiers mélangés)

### Avec FSD (Solution)

```
features/
  blog/               ← Dev A travaille ici
    components/
    hooks/
    api/
  shop/               ← Dev B travaille ici
    components/
    hooks/
    api/
  auth/               ← Dev C travaille ici
    components/
    hooks/
    api/
```

**Avantages :**
- ✅ Pas de conflits (fichiers séparés)
- ✅ Code review par feature (plus simple)
- ✅ Chaque dev sait où travailler

---

## 📊 Comparaison : Avant/Après

### Avant FSD (Structure classique)

```
src/
  components/
    BlogCard.tsx
    ProductCard.tsx
    LoginForm.tsx
  hooks/
    useBlog.ts
    useProducts.ts
    useAuth.ts
  api/
    blogApi.ts
    shopApi.ts
    authApi.ts
```

**Problèmes :**
- ❌ Difficile de trouver tous les fichiers du blog
- ❌ Risque de conflits entre développeurs
- ❌ Difficile de réutiliser une feature complète

### Après FSD

```
src/
  features/
    blog/
      components/
      hooks/
      api/
    shop/
      components/
      hooks/
      api/
    auth/
      components/
      hooks/
      api/
```

**Avantages :**
- ✅ Tout le code du blog est au même endroit
- ✅ Pas de conflits (features isolées)
- ✅ Facile de réutiliser une feature complète

---

## 🎯 Cas d'usage réels

### 1. E-commerce

```
features/
  products/      # Catalogue produits
  cart/          # Panier
  checkout/      # Processus de commande
  orders/        # Historique des commandes
  reviews/       # Avis clients
  wishlist/      # Liste de souhaits
```

**Pourquoi FSD ?**
- Chaque domaine est distinct
- Équipe peut travailler en parallèle
- Facile d'ajouter de nouvelles features

### 2. Application médicale

```
features/
  patients/      # Gestion patients
  consultations/ # Consultations
  prescriptions/ # Ordonnances
  billing/       # Facturation
  reports/       # Rapports médicaux
```

**Pourquoi FSD ?**
- Domaines métier très distincts
- Conformité et sécurité par domaine
- Facile de tester chaque feature isolément

### 3. Plateforme SaaS

```
features/
  dashboard/     # Tableau de bord
  projects/      # Gestion de projets
  team/          # Gestion d'équipe
  billing/       # Facturation
  settings/      # Paramètres
  analytics/     # Analytics
```

**Pourquoi FSD ?**
- Application qui va grandir
- Plusieurs équipes de développement
- Features peuvent être des modules payants

---

## 💡 Points clés à retenir

1. **Isolation** : Chaque feature est indépendante
2. **Réutilisabilité** : Features peuvent être réutilisées
3. **Scalabilité** : Facile d'ajouter de nouvelles features
4. **Collaboration** : Plusieurs devs peuvent travailler en parallèle
5. **Maintenabilité** : Code organisé par domaine métier

---

**Explorez le code pour voir comment chaque feature est isolée ! 🚀**
