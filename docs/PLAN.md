# Plan de développement — Illuminagy Landing Page

## Objectif
Créer une landing page publique pour le produit **Illuminagy** (SaaS IA pour l'immobilier au Maroc), cohérente avec le dashboard existant sur `illuminagy.com`.

## Stack Technique
- **Framework**: React + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icônes**: Lucide React
- **Polices**: Google Fonts — Manrope (titres) + Inter (corps)

## Architecture des sections
| Section | Description |
|---|---|
| `<Navigation>` | Barre de navigation fixe avec liens, "Connexion" et bouton CTA |
| `<Hero>` | Titre principal, pitch produit, photo hero, badges flottants animés |
| `<Features>` | 4 cartes de fonctionnalités clés (WhatsApp, Darija, Catalogue, RDV) |
| `<Pricing>` | Grille tarifaire 4 paliers avec toggle Mensuel/Annuel |
| `<FAQ>` | 4 questions fréquentes avec accordéon animé |
| `<Footer>` | Liens produit/société, réseaux sociaux, copyright |

## Workflow de mise à jour
1. Modifier les composants dans `src/App.jsx`
2. Modifier les styles dans `src/index.css`
3. Lancer `npm run dev` pour prévisualiser localement
4. Vérifier sur mobile (responsive)
5. Committer et pousser sur GitHub

## Contraintes de design
- **Pas de Tailwind arbitraire** : utiliser les variables CSS définies dans `index.css`
- **Mobile-first** : toutes les sections doivent être responsive
- **Cohérence visuelle** : respecter la charte graphique définie dans `DESIGN_SPEC.md`
