# 🏗️ Architecture Feature-Sliced Design

## 📋 Vue d'ensemble

Ce projet démontre **Feature-Sliced Design (FSD)** avec 3 features concrètes :
- **Blog** - Articles de blog
- **Shop** - Boutique en ligne
- **Auth** - Authentification

## 🎯 Principes FSD

### 1. Organisation par domaines métier

Au lieu d'organiser par type de fichier :
```
❌ Structure classique
components/
  BlogCard.tsx
  ProductCard.tsx
  LoginForm.tsx
hooks/
  useBlog.ts
  useProducts.ts
  useAuth.ts
```

FSD organise par feature :
```
✅ Structure FSD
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

### 2. Isolation des features

Chaque feature est **indépendante** :
- Peut être développée séparément
- Peut être testée isolément
- Peut être réutilisée dans d'autres projets

### 3. Règles d'import

```
features → shared ✅
shared → features ❌

features/blog → features/shop ❌
features/blog → shared ✅
```

**Règle** : On ne peut importer que vers les couches inférieures.

## 📁 Structure du projet

```
fsd-example/
├── src/
│   ├── app/                    # Configuration
│   │   ├── providers/          # Providers React
│   │   └── store/              # Redux store
│   │
│   ├── pages/                  # Pages (routes)
│   │   ├── blog/
│   │   ├── shop/
│   │   └── auth/
│   │
│   ├── features/               # ⭐ Features (domaines métier)
│   │   ├── blog/               # Feature Blog
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── store/
│   │   │   ├── types/
│   │   │   └── index.ts        # API publique
│   │   │
│   │   ├── shop/               # Feature Shop
│   │   │   ├── api/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── store/
│   │   │   └── index.ts
│   │   │
│   │   └── auth/               # Feature Auth
│   │       ├── api/
│   │       ├── components/
│   │       ├── hooks/
│   │       └── index.ts
│   │
│   └── shared/                 # Code partagé
│       ├── api/                # Client API
│       ├── components/         # Composants UI
│       ├── hooks/              # Hooks partagés
│       ├── lib/                # Utilitaires
│       └── types/              # Types partagés
│
└── docs/                       # Documentation
```

## 🔄 Flux de données

```
Page (pages/blog/)
    ↓
Feature Hook (features/blog/hooks/useBlog)
    ↓
Feature API (features/blog/api/blogApi)
    ↓
Shared API Client (shared/api/client)
    ↓
Backend API
```

## 💡 Exemple concret : Feature Blog

### Structure

```
features/blog/
├── api/
│   └── blogApi.ts              # API spécifique au blog
├── components/
│   ├── ArticleCard/            # Composant article
│   └── ArticleForm/             # Formulaire article
├── hooks/
│   └── useBlog.ts              # Hook pour utiliser le blog
├── store/
│   ├── blogSlice.ts            # Redux slice
│   └── blogThunks.ts           # Actions async
├── types/
│   └── article.types.ts        # Types Article
└── index.ts                     # Exports publics
```

### Utilisation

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

## 🎯 Avantages FSD

### 1. Scalabilité
- ✅ Facile d'ajouter de nouvelles features
- ✅ Pas de conflits entre features

### 2. Maintenabilité
- ✅ Code organisé par domaine métier
- ✅ Facile de trouver le code lié à une feature

### 3. Réutilisabilité
- ✅ Features indépendantes
- ✅ Peuvent être réutilisées dans d'autres projets

### 4. Collaboration
- ✅ Plusieurs développeurs peuvent travailler en parallèle
- ✅ Chaque feature est isolée

## 📊 Comparaison

### Structure classique (par type)

```
components/
  BlogCard.tsx
  ProductCard.tsx
  LoginForm.tsx
hooks/
  useBlog.ts
  useProducts.ts
  useAuth.ts
```

**Problèmes :**
- ❌ Difficile de trouver tous les fichiers liés au blog
- ❌ Risque de conflits entre développeurs
- ❌ Difficile de réutiliser une feature complète

### Structure FSD (par feature)

```
features/
  blog/
    components/
    hooks/
    api/
  shop/
    components/
    hooks/
    api/
```

**Avantages :**
- ✅ Tout le code du blog est au même endroit
- ✅ Pas de conflits (features isolées)
- ✅ Facile de réutiliser une feature complète

## 🎓 Résumé

**Feature-Sliced Design** organise votre code par **domaines métier** plutôt que par type de fichier, ce qui rend votre application plus **scalable, maintenable et collaborative**.
