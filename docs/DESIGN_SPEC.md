# Spécifications de Design — Illuminagy Landing Page

## 1. Thème général
**Nom :** "Modern SaaS Professional"
**Mode :** Clair (Light Theme)
**Inspiration :** Dashboard Illuminagy sur `illuminagy.com`

## 2. Palette de couleurs

| Token CSS | Valeur | Usage |
|---|---|---|
| `--color-primary` | `#2563EB` | Boutons CTA, accents, liens |
| `--color-primary-light` | `#60A5FA` | Dégradés, icônes légères |
| `--color-primary-dark` | `#1E40AF` | Hover sur boutons primaires |
| `--color-background` | `#F9FAFB` | Fond de page général |
| `--color-secondary` | `#F3F4F6` | Sections alternées |
| `--color-text-main` | `#1E293B` | Titres et texte principal |
| `--color-text-muted` | `#64748B` | Texte secondaire, descriptions |

**Couleurs de statut (non tokenisées, Tailwind natif) :**
- `green-500` / `green-100` : Succès, checkmarks, garanties
- `blue-50` / `blue-100` : Encadrés informatifs
- `red-500` : Alertes, erreurs

## 3. Typographie

| Usage | Police | Poids | Taille |
|---|---|---|---|
| Titres (H1-H4) | **Manrope** | `800` (ExtraBold) | `text-5xl` à `text-7xl` |
| Corps | **Inter** | `400` (Regular) | `text-base` à `text-xl` |
| Labels/Boutons | **Inter** | `600`–`700` (Bold) | `text-sm` |
| Badges/Capsules | **Inter** | `700` (Bold, uppercase) | `text-xs` |

## 4. Composants de base

### Cartes (`.card-white`)
```css
background: white;
border: 1px solid #F3F4F6;
box-shadow: 0 1px 3px rgba(0,0,0,0.07);
border-radius: 16px;
padding: 32px;
```
**Hover:** shadow augmente, bordure prend une teinte primaire légère.

### Bouton Primaire (`.btn-primary`)
```css
background: #2563EB;
color: white;
font-weight: 700;
border-radius: 9999px; /* pill */
padding: 12px 24px;
```
**Hover:** `#1E40AF` + translateY(-2px).

### Bouton Secondaire (`.btn-secondary`)
```css
background: white;
border: 1px solid #E2E8F0;
color: #1E293B;
border-radius: 9999px;
padding: 12px 24px;
```
**Hover:** Bordure bleue + texte bleu.

### Navigation (`.glass-nav`)
```css
background: rgba(255,255,255,0.8);
backdrop-filter: blur(12px);
border-bottom: 1px solid #F3F4F6;
position: fixed;
```

## 5. Espacements
- **Section padding vertical :** `py-24` (96px)
- **Section padding horizontal :** `px-6` max-width `max-w-7xl mx-auto`
- **Espacement interne cartes :** `p-8` (32px)
- **Gap entre cartes :** `gap-8` (32px) sur desktop, `gap-6` sur tablette

## 6. Grille tarifaire

| Palier | Prix Mensuel | Prix Annuel (-20%) |
|---|---|---|
| Agent Qualification | 799 MAD | 639 MAD |
| Agent Agence | 1 499 MAD | 1 199 MAD |
| Agent Autonome | 2 999 MAD | 2 399 MAD |
| Enterprise | 8 000+ MAD | Sur devis |

**Note :** Frais d'installation uniques de **3 500 MAD** pour tous les paliers.
**Garantie :** Remboursement intégral (hors installation) dans les 30 jours.

## 7. Do's and Don'ts

### ✅ À faire
- Utiliser les variables CSS `--color-*` définies dans `index.css`
- Toujours penser mobile-first
- Utiliser `framer-motion` pour les animations d'entrée (`whileInView`)
- Maintenir un contraste WCAG AA minimum (ratio 4.5:1)

### ❌ À éviter
- Valeurs de couleurs codées en dur dans les composants (ex: `#2563EB` dans JSX)
- Polices de substitution (toujours charger Manrope + Inter depuis Google Fonts)
- Animations trop rapides (< 300ms) qui semblent brusques
- Sections sans version mobile vérifiée
