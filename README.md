# Suite Clinique Dentaire — 3 Outils en 1 Seule GitHub Page

Ce dossier regroupe vos 3 applications sur **une seule URL** (ex. `https://drlubszynski.github.io/`) avec bascule instantanée par onglets et conservation de l’état saisi dans chaque outil :

1. **🚦 Risques Implantologie** (`./apps/risques-implantologie.html`) — Arbre décisionnel IFCIA & bilan multi-comorbidités.
2. **💊 ATB HAS 2026** (`./apps/atb-has-2026.html`) — Prescription bucco-dentaire Adulte & Enfant (poids / âge).
3. **🔩 BlueTube** (`./apps/bluetube/`) — Simulateur de forage implantaire & tube BlueSkyPlan.

## Déploiement simple en 1 seul dépôt GitHub Pages

### Option recommandée : créer le dépôt racine `drlubszynski.github.io`
1. Créez un dépôt nommé exactement **`drlubszynski.github.io`** sur GitHub (ou un dépôt unique comme `Suite-Clinique`).
2. Envoyez tout le contenu de ce dossier (`index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `.nojekyll`, `apps/`, `.github/`) sur la branche `main`.
3. Dans **Settings → Pages** : sélectionnez **Deploy from a branch** → **`main` / `/ (root)`** (ou **GitHub Actions** si vous utilisez le workflow inclus).
4. Votre adresse unique sera : **`https://drlubszynski.github.io/`** (ou `https://drlubszynski.github.io/Suite-Clinique/`).

> Ensuite, vous pouvez sans problème désactiver GitHub Pages ou archiver les 2–3 anciens dépôts séparés si vous n’en voulez plus qu’un seul.
