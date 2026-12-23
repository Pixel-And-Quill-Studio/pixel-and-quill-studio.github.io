# Site web — Pixel & Quill Studio

Site statique du studio [Pixel & Quill Studio](https://pixelandquillstudio.com), construit avec **Astro** et **SCSS** en 9 langues (anglais à la racine `/`, français sous `/fr/`, plus `de`, `es`, `it`, `ja`, `ko`, `pl`, `pt-br`).

## Arborescence du projet

```text
.
├── astro.config.mjs         # Configuration Astro
├── public/                  # Fichiers servis tels quels (polices, images, badges, kit presse, CNAME)
│   ├── assets/              # Polices (.ttf), logos, visuels de jeux, badges Google Play
│   └── press/               # Archives ZIP, captures, trailers et flyers du kit presse
└── src/
    ├── data/                # Tous les contenus et textes du site (aucun HTML à dupliquer)
    │   ├── site.json        # Identité du studio, réseaux sociaux, liste des langues
    │   ├── games.json       # Fiches des jeux (Sentence, One Last Heist, ...)
    │   ├── updates.json     # Historique des versions (page Nouveautés)
    │   ├── newsletter.json  # Configuration du formulaire Brevo
    │   ├── i18n/<lang>.json # Textes d'interface (1 fichier JSON par langue)
    │   └── content/
    │       ├── legal/       # Mentions légales, confidentialité, CGU du studio (.md)
    │       └── games/       # Détails et textes légaux propres à chaque jeu (.md)
    ├── layouts/
    │   └── Layout.astro     # Gabarit commun : <head>, en-tête, menu, sélecteur de langue, pied de page
    ├── pages/
    │   ├── [...lang]/       # 1 fichier par type de page (généré pour les 9 langues)
    │   │   ├── index.astro        # Accueil
    │   │   ├── games.astro        # Liste des jeux
    │   │   ├── updates.astro      # Nouveautés
    │   │   ├── contact.astro      # Contact
    │   │   ├── press.astro        # Kit presse
    │   │   ├── [legalDoc].astro   # Mentions légales / Confidentialité / CGU du studio
    │   │   └── [game]/
    │   │       ├── index.astro    # Fiche d'un jeu
    │   │       └── [doc].astro    # Pages légales propres à un jeu
    │   ├── 404.astro        # Page 404
    │   ├── sitemap.xml.ts   # Sitemap multilingue (hreflang)
    │   ├── robots.txt.ts    # robots.txt
    │   └── [legacy].html.ts # Redirections des anciennes URL (.html)
    ├── components/          # Petits blocs réutilisables (Hero, GameCard, Carousel, Newsletter, CookieBanner...)
    ├── styles/              # SCSS découpé par zone (compilé automatiquement par Astro)
    ├── scripts/             # Scripts navigateur (menu mobile, langues, cookies GA4, newsletter)
    └── lib/                 # Fonctions TypeScript (config, i18n, urls, games, legal, seo, head-scripts)
```

## Où faire les modifications courantes

- **Modifier un texte d'interface** (menu, boutons, libellés…) : modifier le fichier de la langue dans `src/data/i18n/<lang>.json`. Si une clé manque, l'anglais (`en.json`) sert de secours.
- **Modifier un texte légal** : modifier le fichier Markdown correspondant dans `src/data/content/legal/` (studio) ou `src/data/content/games/` (jeu).
- **Ajouter une balise partagée dans `<head>`** (meta de vérification, script, favicon…) : modifier un seul fichier, `src/layouts/Layout.astro`. La balise apparaîtra automatiquement sur les 109 pages dans toutes les langues.
- **Ajouter une entrée dans « Nouveautés »** : ajouter un objet en haut du tableau `releases` dans `src/data/updates.json` (uniquement les versions publiées en production).
- **Ajouter un nouveau jeu** : ajouter une entrée dans `src/data/games.json`, placer son icône et ses visuels dans `public/assets/games/<slug>/`, et créer ses fichiers Markdown dans `src/data/content/games/`. Astro génère automatiquement sa fiche et ses liens dans les 9 langues.

## Organisation des styles (SCSS)

Le point d'entrée est `src/styles/main.scss`, importé une seule fois dans `Layout.astro`. Chaque partie du site a son fichier :

- `_variables.scss` : couleurs (variables CSS `:root`), polices, points de rupture (`359px`, `480px`, `640px`, `700px`, `799px`) et mixins responsive (`below`, `above`, `between`).
- `_fonts.scss` et `_base.scss` : polices auto-hébergées, typographie de base, tableaux, utilitaires.
- `_layout.scss`, `_nav.scss`, `_lang-dropdown.scss`, `_footer.scss` : structure de page, menu hamburger mobile (`<= 799px`) et fallback sans JS.
- `_cards.scss`, `_buttons.scss`, `_hero.scss`, `_carousel.scss`, `_game-page.scss`, `_updates.scss`, `_press.scss`, `_newsletter.scss`, `_cookie-banner.scss`, `_cjk.scss` : composants et sections.

## Commandes locales

```bash
npm install        # Installer les dépendances (Astro, Sass, Marked)
npm run dev        # Lancer le serveur local avec rechargement à chaud
npm run build      # Générer le site complet dans dist/ (109 pages + redirections)
npm run preview    # Prévisualiser le build dist/ en local
```

## Déploiement

Le site est hébergé sur **GitHub Pages**. Tout push sur la branche `main` déclenche automatiquement le build et la mise en ligne sur `https://pixelandquillstudio.com`. Pour préparer une modification sans publier, travailler sur une branche dédiée puis fusionner dans `main` uniquement après vérification (mobile, tablette et PC).
