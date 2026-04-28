# Illuminagy Landing Page — Version Astro 🚀

Cette version d'Illuminagy-Welcome a été migrée de React vers **Astro** pour des performances et un SEO optimaux.

## 🌟 Pourquoi Astro ?
- **Performance :** Près de 0 JS envoyé au client par défaut.
- **Islands Architecture :** Utilisation de React uniquement pour les composants interactifs (Pricing, FAQ, Nav).
- **SEO :** Rendu statique (SSG) pour une indexation parfaite.

## 🛠️ Stack Technique
- **Framework :** [Astro v6](https://astro.build)
- **UI Islands :** [React v19](https://react.dev)
- **Styling :** [Tailwind CSS v4](https://tailwindcss.com)
- **Icons :** [Lucide React](https://lucide.dev)
- **Animations :** [Framer Motion](https://www.framer.com/motion/)

## 📁 Structure du Projet
```text
Illuminagy-Welcome-Astro/
├── docs/                # Documentation (Plan, Spec, Walkthrough)
├── public/              # Assets statiques
├── src/
│   ├── components/      # "Islands" React interactives (.jsx)
│   ├── layouts/         # Layout principal (.astro)
│   ├── pages/           # Pages du site (.astro)
│   └── styles/          # Styles globaux et Tailwind
├── astro.config.mjs     # Configuration Astro
└── package.json
```

## 🚀 Démarrage Rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm run dev

# 3. Accéder au site
# → http://localhost:4321
```

## 📦 Commandes Utiles

| Commande | Action |
| :--- | :--- |
| `npm run dev` | Lance le serveur de dev (HMR) |
| `npm run build` | Génère le site statique dans `./dist/` |
| `npm run preview` | Prévisualise le build localement |
| `npm run astro add ...` | Ajoute une intégration Astro |

---
*Optimisé pour le marché immobilier marocain 🇲🇦*
