# ⚡ Quick Start - FSD Example

## 🚀 Démarrer le projet

```bash
cd fsd-example
npm install
npm run dev
```

Puis visitez : `http://localhost:3000`

## 📁 Structure du projet

```
fsd-example/
├── app/                    # Pages Next.js
│   ├── page.tsx           # Accueil
│   ├── blog/page.tsx      # Page Blog
│   ├── shop/page.tsx      # Page Shop
│   └── auth/login/page.tsx # Page Login
│
├── src/
│   ├── features/          # ⭐ Features (domaines métier)
│   │   ├── blog/          # Feature Blog
│   │   ├── shop/          # Feature Shop
│   │   └── auth/          # Feature Auth
│   │
│   └── shared/            # Code partagé
│       ├── api/
│       └── types/
│
└── docs/                   # Documentation
```

## 🎯 Les 3 Features

### 1. Blog 📝
- **Route :** `/blog`
- **Feature :** `src/features/blog/`
- **Utilisation :** `import { useBlog, ArticleCard } from '@/features/blog'`

### 2. Shop 🛍️
- **Route :** `/shop`
- **Feature :** `src/features/shop/`
- **Utilisation :** `import { useShop, ProductCard } from '@/features/shop'`

### 3. Auth 🔐
- **Route :** `/auth/login`
- **Feature :** `src/features/auth/`
- **Utilisation :** `import { useAuth, LoginForm } from '@/features/auth'`

## 💡 Points clés à observer

1. **Isolation** : Chaque feature est dans son propre dossier
2. **API publique** : Chaque feature exporte via `index.ts`
3. **Réutilisabilité** : Features peuvent être copiées dans d'autres projets
4. **Pas de dépendances** : Features n'importent pas entre elles

## 📚 Documentation

- `ARCHITECTURE.md` - Explication de l'architecture FSD
- `WHEN_TO_USE.md` - Quand utiliser FSD
- `EXAMPLES.md` - Exemples concrets
- `COMPARISON.md` - Comparaison avec/sans FSD

---

**Explorez le code pour comprendre FSD ! 🚀**
