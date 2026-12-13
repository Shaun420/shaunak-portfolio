# Shaunak Hawaldar — Portfolio

![CI](https://github.com/Shaun420/shaunak-portfolio/actions/workflows/ci.yml/badge.svg)
[![Netlify Status](https://api.netlify.com/api/v1/badges/bebe97f8-eb85-4c39-92f6-872b287fc3be/deploy-status)](https://shaun420.netlify.app)

Personal portfolio website. Gatsby 5 + React 18 + Tailwind CSS v3, purple-gradient bento-tile layout with scroll-reveal animations and a games section (Rock Paper Scissors + Minesweeper).

Homepage copy lives in `src/data/content.js` (single source of truth, aligned to the resume PDF); sections are components in `src/components/home/`.

## Develop / build

```bash
npm ci
npm run build     # production build into public/
npm run develop   # local dev server
```

## Updating the resume

The canonical resume file is `static/resume.pdf` (Gatsby copies `static/` to `public/` on build, so the site serves it at `/resume.pdf`). To update: overwrite `static/resume.pdf` with the new PDF, update `src/data/content.js` to match, then:

```bash
npm run build
npm run verify-resume   # checks built public/resume.pdf matches static/resume.pdf
```


