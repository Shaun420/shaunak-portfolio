# Shaunak Hawaldar — Portfolio

![CI](https://github.com/Shaun420/shaunak-portfolio/actions/workflows/ci.yml/badge.svg)

Personal portfolio website. Gatsby 5 + React 18 + Tailwind CSS v3, purple-gradient bento-tile layout with scroll-reveal animations and a games section (Rock Paper Scissors + Minesweeper).

Homepage copy lives in `src/data/content.js` (single source of truth, aligned to the resume PDF); sections are components in `src/components/home/`.

## Develop / build

```bash
npm ci
npm run build     # production build into public/
npm run develop   # local dev server
```

## Updating the resume

After replacing `Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf` in the repo root:

```bash
npm run sync-resume   # copies it to static/resume.pdf and verifies md5
npm run build
```

Then update `src/data/content.js` to match the new PDF.
