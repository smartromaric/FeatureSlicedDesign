# 🎯 Feature-Sliced Design - Projet d'Exemple

Ce projet démontre **Feature-Sliced Design (FSD)** avec des exemples concrets pour comprendre son utilité et quand l'utiliser.

## 📚 Qu'est-ce que Feature-Sliced Design ?

**Feature-Sliced Design** est une méthodologie d'organisation du code qui structure votre application par **domaines métier** (features) plutôt que par type de fichier.

## 🎯 Quand utiliser Feature-Sliced Design ?

### ✅ Utilisez FSD quand :

1. **Application complexe** avec plusieurs domaines métier
   - E-commerce (produits, panier, commandes, paiement)
   - Application médicale (patients, consultations, facturation)
   - CRM (clients, projets, factures)

2. **Équipe multiple** développeurs
   - Chaque développeur travaille sur une feature différente
   - Besoin d'isolation entre les features

3. **Application qui va grandir**
   - Facile d'ajouter de nouvelles features
   - Pas de conflits entre features

4. **Réutilisabilité importante**
   - Features réutilisables dans d'autres projets
   - Composants partagés bien organisés

### ❌ N'utilisez PAS FSD quand :

1. **Petit projet** (< 10 pages)
   - Overhead inutile
   - Structure simple suffit

2. **Prototype rapide**
   - Besoin de vitesse, pas de structure
   - Structure peut venir plus tard

3. **Application très simple**
   - Une seule feature = pas besoin de FSD
   - Structure classique suffit

## 🏗️ Structure FSD

```
src/
├── app/          # Configuration de l'application
├── pages/        # Pages de l'application
├── widgets/      # Widgets complexes (optionnel)
├── features/     # Features (domaines métier) ⭐
├── entities/     # Entités de base (optionnel)
└── shared/       # Code partagé
```

## 📊 Exemple dans ce projet

Ce projet contient 3 features pour démontrer FSD :

1. **Blog** - Gestion d'articles de blog
2. **Shop** - Boutique en ligne (produits, panier)
3. **Auth** - Authentification (login, register)

Chaque feature est **isolée** et peut être développée indépendamment.

## 🚀 Démarrer

```bash
cd fsd-example
npm install
npm run dev
```

## 📖 Documentation

- `ARCHITECTURE.md` - Explication de l'architecture FSD
- `WHEN_TO_USE.md` - Quand utiliser FSD (cas d'usage)
- `EXAMPLES.md` - Exemples concrets de chaque feature
# FeatureSlicedDesign
