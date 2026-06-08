# Laila Libourki — Portfolio

Portfolio personnel de Laila Libourki, Ingénieure Full Stack Junior.  
Construit avec **React + Vite**, déployé sur **GitHub Pages**.

🌐 **Live** : https://LailaDeveloper.github.io/portfolio

---

## Stack technique

- React 19 + Vite 8
- CSS Modules (zéro dépendance UI)
- Animations Canvas (particules) + SVG + CSS keyframes

---

## Développement local

```bash
npm install
npm run dev
```

Le site est accessible sur `http://localhost:5173`.

---

## Déploiement sur GitHub Pages

### Méthode 1 — Automatique (recommandée)

Chaque `git push` sur la branche `main` déclenche automatiquement le pipeline GitHub Actions qui :
1. Installe les dépendances (`npm ci`)
2. Build le projet (`npm run build`)
3. Publie le dossier `dist/` sur la branche `gh-pages`

**Aucune action manuelle requise.**

### Méthode 2 — Manuel depuis le terminal

```bash
npm run deploy
```

Cette commande exécute `npm run build` puis pousse `dist/` sur la branche `gh-pages`.

---

## Configuration GitHub Pages (à faire une seule fois)

1. Aller dans **Settings → Pages** du dépôt GitHub
2. Dans **Source**, sélectionner **Deploy from a branch**
3. Choisir la branche **`gh-pages`** et le dossier **`/ (root)`**
4. Cliquer **Save**

Le site sera disponible à `https://LailaDeveloper.github.io/portfolio` après le premier déploiement (~2 min).

---

## Structure du projet

```
src/
├── App.jsx
├── index.css
├── main.jsx
├── data/               # Données statiques (skills, experience, education)
├── hooks/              # Logique réutilisable (cursor, typed text, particles…)
└── components/
    ├── layout/         # Navbar, Footer, Cursor, SplashScreen, FloatingBadge
    ├── ui/             # SectionLabel, LogoSVG, HeroLogoSVG
    └── sections/       # Hero, About, Skills, Experience, Education, Contact
public/
├── photo.jpg           # Photo de profil
├── favicon.svg         # Icône de l'onglet
└── logo.svg            # Logo complet
```

---

## Ajouter votre photo

Placez votre photo à `public/photo.jpg` (format recommandé : 320×400 px, portrait).

---

© 2026 Laila Libourki
