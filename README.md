# Sekou Kaba Digital Experience

Portfolio moderne, clair et compréhensible par tous.

## Contenu

- Accueil avec photo professionnelle
- À propos
- Compétences
- Parcours
- Projets
- Présentation complète de GBIS
- Feuille de route
- Contact Gmail + Google Sheets
- Responsive
- Animations sobres
- SEO de base
- Accessibilité

## Fichiers

- `index.html`
- `style.css`
- `animations.css`
- `script.js`
- `google-apps-script/Code.gs`
- `INSTALLATION.md`
- `robots.txt`
- `sitemap.xml`
- `assets/images/`
- `assets/documents/`

## Avant publication

Dans `index.html`, remplace :

- `TON_EMAIL@gmail.com`
- les liens LinkedIn et GitHub
- le domaine canonique si nécessaire

Dans `script.js`, remplace :

```javascript
const GOOGLE_SCRIPT_URL = "COLLE_ICI_TON_URL_GOOGLE_APPS_SCRIPT";
```

Dans `google-apps-script/Code.gs`, remplace :

```javascript
const OWNER_EMAIL = "TON_ADRESSE_GMAIL@gmail.com";
```

## Déploiement Netlify

Aucune commande de build.

- Build command : vide
- Publish directory : `/`
