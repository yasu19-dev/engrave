# ENGRAVE — Guide VS Code et publication

Cette landing page en anglais présente les services de personnalisation de casques et de visières au Maroc. Les visiteurs contactent ENGRAVE sur WhatsApp. Le projet utilise React, TypeScript, Vite, Tailwind CSS, Lucide et Framer Motion.

## Ouvrir le site sur Windows

1. Installe Node.js 22 ou 24 avec npm.
2. Décompresse le ZIP. Dans VS Code, utilise **Fichier → Ouvrir le dossier** et sélectionne le dossier `engrave` qui contient `package.json`.
3. Dans **Terminal → Nouveau terminal**, lance les commandes suivantes.

```sh
npm ci
npm run dev
```

Clique sur l’adresse locale affichée par Vite. Tes modifications apparaissent automatiquement. Ctrl+C arrête le serveur.

## Personnaliser le contenu

| Fichier | Éléments à modifier |
| --- | --- |
| `src/App.tsx` | Textes de chaque section, styles de la galerie, questions de FAQ, boutons et coordonnées |
| `src/style.css` | Couleurs dans `:root`, typographie, espacements et mise en page responsive |
| `public/images/` | Logo, favicon, casque principal et six images de la galerie |
| `public/images/social.jpg` | Image de partage au format 1200 × 630 px |
| `index.html` | Titre SEO, description, langue et description du visuel de partage |
| `scripts/build.mjs` | Informations structurées sur l’organisation et son service |
| `.env` | Adresse publique principale |

Pour changer de numéro, recherche `212752820602` et `752-820602` dans le projet. Mets à jour le lien WhatsApp, le numéro affiché et celui des données structurées. Quand tu ajouteras de vraies photos, adapte les légendes et les textes alternatifs à chaque image. Garde la mention « concept » pour les images générées.

## Générer la version à publier

Dans VS Code, duplique `.env.example` et nomme la copie `.env`. Renseigne `SITE_URL` avec l’origine HTTPS réelle de ton site, par exemple ton adresse fournie par l’hébergeur ou ton domaine personnalisé. Cette version est conçue pour un déploiement à la racine du domaine.

```dotenv
SITE_URL=https://ton-domaine.ma
```

Remplace l’adresse d’exemple avant la compilation. Lance ensuite les commandes suivantes.

```sh
npm run build
npm run preview
```

Ouvre l’adresse affichée pour tester la version de production. La commande de build crée le dossier **dist**. Pour un hébergement statique avec transfert de fichiers, envoie **le contenu de dist** dans le répertoire web public de ton domaine. Le fichier index.html doit être directement à la racine. Tu peux aussi utiliser l’URL HTTPS attribuée par un hébergeur statique.

Pour un hébergement relié à Git, place le projet dans ton propre dépôt, puis utilise ces réglages sur l’hébergeur.

| Réglage | Valeur |
| --- | --- |
| Dossier racine | Dossier contenant package.json |
| Installation | npm ci |
| Commande de build | npm run build |
| Répertoire à publier | dist |
| Variable d’environnement | SITE_URL = adresse HTTPS publique définitive |

Après un changement de domaine ou de contenu, refais le build et redéploie. Le site livré fonctionne sans serveur Node en production.

## Référencement intégré

Le build écrit le contenu complet dans index.html, y compris les services et la FAQ. React active ensuite le menu et la galerie dans le navigateur. Le build génère également l’URL canonique, le sitemap XML, robots.txt, les métadonnées de partage et les données structurées Organization et Service. Le sitemap contient une seule page car les sections sont des ancres de cette page.

## Après la mise en ligne

1. Ouvre ton domaine en navigation privée. Vérifie l’accueil, la galerie et la destination du bouton WhatsApp.
2. Ouvre /sitemap.xml et /robots.txt sur ce domaine. Vérifie que les adresses correspondent à ton URL publique.
3. Dans Google Search Console, ajoute et valide la propriété du site. Dans **Sitemaps**, envoie l’adresse du sitemap. Dans **Inspection de l’URL**, tu peux ensuite contrôler la page d’accueil.

[Google Search Console](https://search.google.com/search-console/) · [Guide Google sur les sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap)
