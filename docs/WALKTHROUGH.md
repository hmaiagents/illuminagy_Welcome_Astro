# Journal des modifications — Illuminagy Landing Page

## v2.0.0 — 28 Avril 2026 (Redesign Complet)

### Résumé
Refonte complète de la landing page pour aligner le style avec le dashboard de production `illuminagy.com`. Passage du thème **"Sovereign Lens" (sombre/doré)** vers le thème **"Modern SaaS Professional" (clair/bleu)**.

### Modifications apportées

#### 🎨 Design System (`src/index.css`)
- **Couleur primaire** : Changé de `#D4AF37` (or) → `#2563EB` (bleu)
- **Fond** : Changé de `#0a0e1a` (noir profond) → `#F9FAFB` (gris clair)
- **Texte** : Changé de `white` → `#1E293B` (ardoise foncée)
- **Mode** : `color-scheme: dark` → `color-scheme: light`
- Ajout des variables `--color-text-main` et `--color-text-muted`
- Remplacement des classes `.glass` par `.card-white` (cartes blanches avec ombres légères)
- Ajout de la classe `.glass-nav` pour la navigation transparente/floue
- Mise à jour de la scrollbar (grise au lieu de dorée)

#### 📐 Composants React (`src/App.jsx`)
- **Navigation** : Logo avec icône bleue, liens gris→bleu au hover, boutons mis à jour
- **Hero** : Nouvelle photo (villa moderne), badges flottants animés avec stats, suppression des blurs colorés du fond
- **Features** : Cartes blanches avec hover interactif (icône vire au bleu sur fond bleu), contenu de description mis à jour
- **Pricing** : Refonte complète du tableau tarifaire
  - 4 nouveaux paliers issus du PDF `PRICING_STRATEGY.pdf`
  - Nouveau toggle Mensuel/Annuel (style pill button au lieu du toggle switch)
  - Affichage des frais d'installation (3 500 MAD)
  - Encadré "Garantie 30 jours" ajouté
  - Check marks verts au lieu de check circles bleus
- **FAQ** : Section redesignée avec fond blanc, questions enrichies (frais cachés, numéro actuel)
- **Footer** : Fond blanc, couleurs mises à jour, icônes sociales redessinées
- **Supprimés** : Sections `Demo`, `Workflow`, `Blog`, `About` (simplification)

#### 📋 Pricing (données mises à jour)

| Palier | Avant | Après |
|---|---|---|
| Plan 1 | Starter — 799 MAD | Agent Qualification — 799 MAD |
| Plan 2 | Agent Agence — 1 499 MAD | Agent Agence — 1 499 MAD ✓ |
| Plan 3 | Agent Autonome — 2 999 MAD | Agent Autonome — 2 999 MAD ✓ |
| Plan 4 | Enterprise — Sur devis | Enterprise — Dès 8 000 MAD |

---

## v1.0.0 — Avril 2026 (Version Initiale)

### Résumé
Création initiale de la landing page avec le thème "Sovereign Lens" (sombre/doré) incluant les sections : Hero, Demo, Features, Workflow, Pricing, About, Blog, FAQ, Footer.

**Stack :** React + Vite + Tailwind CSS v4 + Framer Motion + Lucide React
