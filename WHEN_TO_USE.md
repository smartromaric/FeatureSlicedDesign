# 🎯 Quand utiliser Feature-Sliced Design ?

## ✅ Utilisez FSD quand...

### 1. Application avec plusieurs domaines métier

**Exemple : E-commerce**
```
features/
  products/      # Gestion des produits
  cart/          # Panier d'achat
  orders/        # Commandes
  payment/       # Paiement
  reviews/       # Avis clients
```

**Pourquoi FSD ?**
- Chaque domaine est isolé
- Facile d'ajouter de nouvelles features (ex: wishlist)
- Équipe peut travailler en parallèle

### 2. Équipe de plusieurs développeurs

**Scénario :**
- Dev A travaille sur `features/products`
- Dev B travaille sur `features/cart`
- Dev C travaille sur `features/payment`

**Avantages FSD :**
- ✅ Pas de conflits Git (fichiers séparés)
- ✅ Code review plus simple (par feature)
- ✅ Déploiement indépendant possible

### 3. Application qui va grandir

**Timeline :**
- Semaine 1 : Feature `products`
- Semaine 2 : Feature `cart`
- Semaine 3 : Feature `orders`
- Semaine 4 : Feature `reviews`

**Avec FSD :**
- ✅ Ajouter une feature = créer un nouveau dossier
- ✅ Pas besoin de modifier les features existantes
- ✅ Structure claire et prévisible

### 4. Réutilisabilité importante

**Cas d'usage :**
- Feature `auth` réutilisable dans plusieurs projets
- Feature `blog` peut être un package npm
- Feature `shop` peut être vendue séparément

**Avec FSD :**
- ✅ Feature complète = un dossier
- ✅ Facile de copier/déplacer
- ✅ API publique via `index.ts`

## ❌ N'utilisez PAS FSD quand...

### 1. Petit projet (< 10 pages)

**Exemple :**
- Site vitrine simple
- Landing page
- Portfolio personnel

**Pourquoi pas FSD ?**
- ❌ Overhead inutile
- ❌ Structure simple suffit
- ❌ Pas assez de features pour justifier

**Structure alternative :**
```
src/
  components/
  pages/
  utils/
```

### 2. Prototype rapide

**Scénario :**
- MVP à livrer rapidement
- Proof of concept
- Hackathon

**Pourquoi pas FSD ?**
- ❌ Temps de setup
- ❌ Structure peut venir plus tard
- ❌ Focus sur la fonctionnalité

### 3. Application très simple

**Exemple :**
- Todo app
- Calculatrice
- Convertisseur

**Pourquoi pas FSD ?**
- ❌ Une seule feature = pas besoin de FSD
- ❌ Structure classique suffit
- ❌ Pas de complexité à gérer

## 📊 Tableau de décision

| Critère | Utiliser FSD ? |
|---------|----------------|
| **Nombre de features** | > 3 features → ✅ Oui |
| **Taille de l'équipe** | > 2 développeurs → ✅ Oui |
| **Durée du projet** | > 3 mois → ✅ Oui |
| **Complexité** | Moyenne à élevée → ✅ Oui |
| **Réutilisabilité** | Features réutilisables → ✅ Oui |
| **Prototype rapide** | ❌ Non |
| **Petit projet** | < 10 pages → ❌ Non |

## 🎯 Exemples concrets

### ✅ Cas d'usage FSD

#### 1. E-commerce
```
features/
  products/      # Catalogue produits
  cart/          # Panier
  checkout/      # Checkout
  orders/        # Commandes
  reviews/        # Avis
  wishlist/      # Liste de souhaits
```
**Pourquoi FSD ?** → Plusieurs domaines métier, équipe multiple

#### 2. Application médicale
```
features/
  patients/      # Gestion patients
  consultations/ # Consultations
  prescriptions/ # Ordonnances
  billing/       # Facturation
  reports/       # Rapports
```
**Pourquoi FSD ?** → Domaines métier distincts, complexité élevée

#### 3. Plateforme SaaS
```
features/
  dashboard/     # Tableau de bord
  projects/      # Projets
  team/          # Équipe
  billing/       # Facturation
  settings/      # Paramètres
```
**Pourquoi FSD ?** → Application qui va grandir, plusieurs équipes

### ❌ Cas où FSD n'est pas nécessaire

#### 1. Site vitrine
```
pages/
  home/
  about/
  contact/
```
**Pourquoi pas FSD ?** → Trop simple, pas de domaines métier

#### 2. Todo App
```
components/
  TodoList.tsx
  TodoItem.tsx
hooks/
  useTodos.ts
```
**Pourquoi pas FSD ?** → Une seule feature (todos)

#### 3. Landing page
```
components/
  Hero.tsx
  Features.tsx
  CTA.tsx
```
**Pourquoi pas FSD ?** → Pas de logique métier complexe

## 🔄 Migration vers FSD

### Quand migrer ?

1. **Projet qui grandit**
   - Commencez simple
   - Migrez vers FSD quand vous avez 3+ features

2. **Équipe qui s'agrandit**
   - Structure classique → Conflits
   - Migrez vers FSD pour isoler le travail

3. **Code qui devient difficile à maintenir**
   - Fichiers dispersés
   - Migrez vers FSD pour organiser

### Comment migrer ?

1. **Identifier les features**
   - Regrouper les fichiers par domaine métier

2. **Créer la structure FSD**
   - Créer `features/feature-name/`

3. **Déplacer progressivement**
   - Une feature à la fois
   - Tester après chaque migration

## 📝 Checklist : Dois-je utiliser FSD ?

- [ ] Mon application a **plus de 3 domaines métier** distincts
- [ ] Mon équipe a **plus de 2 développeurs**
- [ ] Mon projet va **durer plus de 3 mois**
- [ ] J'ai besoin de **réutiliser des features** dans d'autres projets
- [ ] Mon application va **grandir** avec de nouvelles features
- [ ] J'ai des **conflits Git** fréquents entre développeurs
- [ ] Le code devient **difficile à maintenir**

**Si 4+ réponses OUI → Utilisez FSD ! ✅**

## 🎓 Résumé

**Utilisez FSD pour :**
- ✅ Applications complexes avec plusieurs domaines
- ✅ Équipes multiples
- ✅ Projets qui vont grandir
- ✅ Besoin de réutilisabilité

**N'utilisez PAS FSD pour :**
- ❌ Petits projets simples
- ❌ Prototypes rapides
- ❌ Applications avec une seule feature

**Règle d'or :** Si vous avez **3+ features distinctes**, FSD est probablement une bonne idée ! 🚀
