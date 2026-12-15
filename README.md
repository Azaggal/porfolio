# Timoté Godard — Portfolio (Astro)

Portfolio statique bilingue (**EN** par défaut, **FR** sur `/fr/`), conçu avec Astro sans framework CSS ni dépendances lourdes, prêt pour un déploiement automatique sur GitHub Pages (`timote-godard.github.io`).

## Lancer en local

```bash
npm install
npm run dev
```

Le site sera accessible localement sur `http://localhost:4321` (version française sur `http://localhost:4321/fr/`).

Pour générer la version statique finale :

```bash
npm run build
npm run preview
```

## Ajouter des photos ou captures d'écran

1. Placez vos images dans `public/images/` avec le nom exact attendu (`.jpg`, `.jpeg`, `.png` ou `.webp`) :
   - `snowblind-server.jpg` pour le boîtier PETG tactile Snowblind sur la page d'accueil
   - `minecraft-aventure.png`, `agenda-remake.png`, `chaosedge.png`, `culture-de-geek.png` pour les pages projets
2. La détection est **automatique** au démarrage (`npm run dev`) et au build (`npm run build`), sans toucher au code.
3. Si vous utilisez un autre nom de fichier, ajoutez `screenshotPath: '/images/nom-du-fichier.png'` sur le projet concerné dans `src/data/projects.ts`.

## Modifier le contenu ou le CV

- **Textes, expériences, formation, compétences** : `src/data/site.ts`
- **Projets phares & projets secondaires** : `src/data/projects.ts`
- **Style & couleurs** : `src/styles/global.css`
- **CV PDF** : remplacer `public/Timote_Godard_CV.pdf`

## Déploiement automatique sur GitHub Pages

Le workflow `.github/workflows/deploy.yml` compile le site sur les serveurs GitHub Actions à chaque push sur `main`.

Dans les réglages du dépôt GitHub (`timote-godard.github.io`) :
1. Ouvrez **Settings → Pages**.
2. Sous **Build and deployment → Source**, sélectionnez **GitHub Actions**.
3. Poussez le contenu de ce dossier sur la branche `main`.
