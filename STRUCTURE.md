# 📁 Structure du Projet FSD

## 🎯 Vue d'ensemble

Ce projet démontre **Feature-Sliced Design** avec 3 features isolées.

## 📂 Structure complète

```
fsd-example/
├── app/                          # Next.js App Router
│   ├── page.tsx                  # Page d'accueil
│   ├── blog/page.tsx             # Page Blog
│   ├── shop/page.tsx             # Page Shop
│   └── auth/login/page.tsx       # Page Login
│
├── src/
│   ├── features/                 # ⭐ Features (domaines métier)
│   │   │
│   │   ├── blog/                 # Feature Blog
│   │   │   ├── api/
│   │   │   │   └── blogApi.ts    # API articles
│   │   │   ├── components/
│   │   │   │   └── ArticleCard/
│   │   │   │       ├── ArticleCard.tsx
│   │   │   │       └── index.ts
│   │   │   ├── hooks/
│   │   │   │   └── useBlog.ts    # Hook pour utiliser le blog
│   │   │   ├── types/
│   │   │   │   └── article.types.ts
│   │   │   └── index.ts          # API publique
│   │   │
│   │   ├── shop/                 # Feature Shop
│   │   │   ├── api/
│   │   │   │   └── shopApi.ts    # API produits
│   │   │   ├── components/
│   │   │   │   └── ProductCard/
│   │   │   │       ├── ProductCard.tsx
│   │   │   │       └── index.ts
│   │   │   ├── hooks/
│   │   │   │   └── useShop.ts    # Hook avec logique panier
│   │   │   ├── types/
│   │   │   │   └── product.types.ts
│   │   │   └── index.ts          # API publique
│   │   │
│   │   └── auth/                 # Feature Auth
│   │       ├── api/
│   │       │   └── authApi.ts    # API authentification
│   │       ├── components/
│   │       │   └── LoginForm/
│   │       │       ├── LoginForm.tsx
│   │       │       └── index.ts
│   │       ├── hooks/
│   │       │   └── useAuth.ts    # Hook pour gérer l'auth
│   │       ├── types/
│   │       │   └── auth.types.ts
│   │       └── index.ts           # API publique
│   │
│   └── shared/                    # Code partagé
│       ├── api/
│       │   └── client.ts         # Client API centralisé
│       └── types/
│           └── common.types.ts    # Types communs
│
└── docs/                          # Documentation
    ├── ARCHITECTURE.md
    ├── WHEN_TO_USE.md
    ├── EXAMPLES.md
    ├── COMPARISON.md
    └── FSD_UTILITY.md
```

## 🔄 Flux de données

### Exemple : Feature Blog

```
Page (app/blog/page.tsx)
    ↓
Hook (features/blog/hooks/useBlog.ts)
    ↓
API (features/blog/api/blogApi.ts)
    ↓
Shared API (shared/api/client.ts)
    ↓
Backend (simulé avec données mock)
```

## 🎯 Règles d'import

```
✅ Autorisé :
features/blog → shared
pages/blog → features/blog
pages/blog → shared

❌ Interdit :
shared → features/blog
features/blog → features/shop
features/blog → features/auth
```

**Règle :** On ne peut importer que vers les couches inférieures.

## 💡 Points clés

1. **Isolation** : Chaque feature est indépendante
2. **API publique** : Chaque feature exporte via `index.ts`
3. **Pas de dépendances** : Features n'importent pas entre elles
4. **Code partagé** : Dans `shared/` uniquement

---

**Explorez chaque feature pour comprendre l'isolation ! 🚀**
