# Portfolio Future Changes Roadmap Implementation Plan

> **For Hermes:** Use subagent-driven-development skill to implement this plan task-by-task.

**Goal:** Turn the current working portfolio into a reproducible, CI-built, deployed site whose project claims are clickable proof — in that order.

**Architecture:** Gatsby 5 + React 18 + Tailwind v3 site (purple gradient, bento tiles). All copy lives in `src/data/content.js`; sections are data-driven components in `src/components/home/`; global prefixed CSS (`home.css`, `games.css`) because CSS-module bindings are `undefined` under Gatsby SSR here. No test suite exists — verification is `npm run build` + headless-browser viewport/geometry checks.

**Tech Stack:** Gatsby ^5.15, React 18, Tailwind CSS ^3, react-icons **4.12.0** (pinned: v5 removed brand icons — `SiLinkedin` etc.), GitHub Actions (Phase 1), target host TBD (Phase 1 decision).

**Current context (verified 2026-12-13):**
- `src/pages/` contains only `index.js` + `404.js` — starter pages already deleted.
- `package.json` declares **none** of `gatsby-plugin-image`, `gatsby-source-filesystem`, `gatsby-transformer-sharp`, `gatsby-plugin-sharp`, `gatsby-plugin-manifest`, `gatsby-plugin-postcss`, `tailwindcss`, `react-icons`. Build passes only because they were installed `--no-save`. A fresh clone / `npm ci` breaks.
- Homepage is modular and PDF-aligned (`src/data/content.js` = single source of truth; `static/resume.pdf` md5 `30408b07…` = updated resume PDF). Header is a floating glass pill with scrollspy + mobile hamburger. Games (`GamesSection`) render below Contact.
- GitHub audit done: HookRelay, coursework-portal, CloudAegis are real full projects with Docker/CI; **no repo has Kubernetes manifests** (only a fork's workshop README). The PDF's two headline pipeline projects have no public repo.
- `cloudcredits/` (2.2M reference clone) still in workspace root; its content is already ported into `src/data/content.js` + images — safe to delete.
- Working server for browser tests: `python -m http.server 8799 --directory public` (rebuild first; python http.server serves `public/` from disk so no restart needed between builds).

---

## Phase 0 — Reproducible build (do first; everything else risks built-on-sand)

### Task 1: Save all build dependencies into package.json

**Objective:** A fresh `npm ci` builds the site with zero hand-installed packages.

**Files:**
- Modify: `package.json`, `package-lock.json` (via npm)
- Test: clean-room rebuild below

**Step 1: Install and save in one command** (one command — a later single-package install prunes earlier `--no-save` packages):

```bash
npm install gatsby-plugin-image@^3 gatsby-source-filesystem@^5 gatsby-transformer-sharp@^5 gatsby-plugin-sharp@^5 gatsby-plugin-manifest@^5 gatsby-plugin-postcss@^6 tailwindcss@^3 react-icons@4.12.0
```

Expected: `package.json` dependencies gain all 8 entries; `react-icons` resolves to 4.12.0 (do **not** accept v5 — `SiLinkedin`/`DiGithubBadge` brand icons were removed there; verify `node -e "console.log(typeof require('react-icons/si').SiLinkedin)"` → `function`).

**Step 2: Clean-room proof**

```bash
rm -rf node_modules .cache public
npm ci
npm run build
```

Expected: exit 0. Then browser-check `public/index.html` computed body background is the purple gradient (the `src/components/index.module.css` side-effect import in `src/pages/index.js` must survive any edit).

**Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "build: declare all Gatsby/Tailwind deps (were --no-save only)"
```

### Task 2: Remove the ported reference clone and audit .gitignore

**Objective:** Workspace root contains only the site; nothing reference-only gets committed.

**Files:**
- Delete: `cloudcredits/` (2.2M; content already in `src/data/content.js`, `src/images/avatar.webp`, `src/images/projects/*.png`)
- Modify: `.gitignore` if present (ensure `node_modules/`, `public/`, `.cache/`, `.hermes/` entries)

**Step 1:** Confirm nothing in `src/` references `cloudcredits/` paths: `grep -rn "cloudcredits" src gatsby-config.js` → expect no hits (only history).
**Step 2:** Delete dir; rebuild (`npm run build`, exit 0) to prove independence.
**Step 3:** Commit deletions + .gitignore.

---

## Phase 1 — CI + deployment (slowest value-to-effort ratio; also creates the CI badge the resume claims)

### Task 3: GitHub Actions build workflow

**Files:**
- Create: `.github/workflows/ci.yml`

```yaml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20, cache: npm }
      - run: npm ci
      - run: npm run build
```

**Verify:** push, watch the run go green on GitHub. Add badge to `README.md` (create minimal README if absent): `![CI](https://github.com/Shaun420/<repo>/actions/workflows/ci.yml/badge.svg)`.
**Commit:** `ci: build workflow + status badge`.

### Task 4: Pick hosting target and deploy

**Decision needed (open question Q1):** Netlify (zero code change, instant) vs GitHub Pages (free, but needs `pathPrefix: '/<repo>/'` in `gatsby-config.js` and fixing absolute asset hrefs like `/resume.pdf` to `withPrefix('/resume.pdf')` — touches `Hero.js`, `Header.js` brand/images, manifest icon paths). **Recommendation: Netlify** unless a hard reason for Pages appears.

**Files (Netlify path):** none in repo except optional `netlify.toml` (`[build] command = "npm run build"`, `publish = "public/"`).
**Verify:** live URL loads; `/resume.pdf` downloads the updated PDF (md5 matches `30408b07…`); check mobile viewport on the live host, not just localhost.
**Commit:** optional `deploy: netlify.toml`.

---

## Phase 2 — Make the DevOps claims clickable (site ↔ GitHub audit findings)

### Task 5: Link project tiles to source

**Objective:** Every project tile that has a public repo links to it; PDF-only projects explicitly don't fake it.

**Files:**
- Modify: `src/data/content.js` (add `href` + `linkLabel` per PROJECTS entry)
- Modify: `src/components/home/ProjectsTiles.js` (render external-link affordance `MdOpenInNew` when `href` present; icon verified available in react-icons/md)

**Mapping:** AI Traffic → `github.com/Shaun420/ai-based-traffic-signal`; ingestion pipeline + behavioral analytics → no public repo (leave unlinked; pointing them at `dfs`/`pdl` would misdescribe those repos).

**Verify:** `curl -sI` each href → 200; browser click-through at 375px (tile tap target ≥44px tall, no overflow).

### Task 6: "DevOps builds" strip — HookRelay / coursework-portal / CloudAegis

**Objective:** The Docker/CI claims in the skills tiles get one-click proof.

**Files:**
- Modify: `src/data/content.js` (add `DEVOPS_PROJECTS`: name, one-line desc, stack tags, repo URL, shields CI-badge URL)
- Create: `src/components/home/DevOpsTiles.js` (compact tile row under Projects; reuse `Tile` + `Reveal`, delay stagger 60ms)
- Modify: `src/pages/index.js` (insert `<DevOpsTiles />` between Projects and Certifications grid)

**Content (from audit, all verified in-repo):**
- HookRelay — webhook gateway, Node/Express + MongoDB + Redis/BullMQ; multi-stage Dockerfile, Actions CI w/ service containers. Badge: `.../Shaun420/hookrelay/actions/workflows/ci.yml/badge.svg`
- coursework-portal — FastAPI + PostgreSQL behind Nginx; Compose replicas, healthchecked non-root images; measured 200 concurrent users / 0 failures.
- CloudAegis — AES-256-GCM file storage; ESLint-gated two-stage Actions pipeline → Docker Buildx.

**Verify:** badges render (`img.naturalWidth > 0` in browser); tiles stack at 375px; build exit 0; reveals reach 19+/19 visible after instant jump to bottom (jump-fallback regression check).

### Task 7 (optional, separate repo): Kubernetes manifests for coursework-portal

**Objective:** Make a future "Kubernetes" resume claim true. **Not** portfolio-repo work.

**Files (in coursework-portal repo):** create `k8s/` — `deployment.yaml` (2 replicas, non-root, probes using existing `/healthz`), `service.yaml`, `ingress.yaml`, `hpa.yaml`, `kustomization.yaml`.
**Verify:** `kubectl apply --dry-run=client -k k8s/` (or kubeconform) passes; local kind/minikube smoke if available.
**Then:** update resume PDF skills + site tile copy in the same week the manifests merge — never before.

---

## Phase 3 — Polish (YAGNI-gated; each item independent)

### Task 8: Avatar weight

`src/images/avatar.webp` is 478KB displayed at 128–144px. Regenerate at 288px wide (2x) → target <100KB (sharp one-liner or rebuild via `gatsby-plugin-sharp` pipeline later). **Verify:** same visual, `ls -l` before/after, no CLS (width/height attrs already set in `Hero.js`).

### Task 9: SEO/social meta

**Files:** Modify `src/components/seo.js` — description from `PROFILE.summary` (first ~160 chars), `og:title/description`, canonical `https://shaun420.eu.org/`.
**Verify:** view-source on built `public/index.html` shows meta tags.

### Task 10: Lazy-load the games section

**Files:** Modify `src/pages/index.js` — `React.lazy(() => import("../components/games/GamesSection"))` + `<React.Suspense fallback={fixed-height placeholder}>` so CLS ≈ 0.
**Verify:** initial load doesn't fetch games chunk (network log), games still fully playable (RPS round + Minesweeper board at 375px), build exit 0. Revert if chunk-splitting fights Gatsby SSR.

### Task 11: Accessibility sweep

- Nav pills in `src/components/header.js` lack the `home-pressable` focus ring — add `focus-visible:outline` classes (3px violet).
- Measure contrast of `text-white/70` small text on the gradient (worst stop `#9D50BB`) — must be ≥4.5:1 for body text; bump to `/80` where it fails.
- Lighthouse (optional): target a11y/perf ≥90; record scores, fix only sub-90 items.

---

## Phase 4 — Content operations (so future resume edits stay one-file)

### Task 12: One-command resume sync

**Files:**
- Create: `scripts/sync-resume.mjs` (copies `Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf` → `static/resume.pdf`, prints both md5s, fails on mismatch — plain Node, cross-platform)
- Modify: `package.json` scripts (`"sync-resume": "node scripts/sync-resume.mjs"`)

**Verify:** run it, md5 of `static/resume.pdf` == source; rebuild; `public/resume.pdf` md5 matches.
**Note in README:** after any resume PDF update → edit `src/data/content.js` to match + run `npm run sync-resume` + rebuild.

---

## Verification matrix (every phase)

| Check | Command / method | Expected |
|---|---|---|
| Build | `npm run build` | exit 0 |
| Fresh-clone build (Phase 0 only) | `rm -rf node_modules .cache public && npm ci && npm run build` | exit 0 |
| Gradient survived | browser `getComputedStyle(document.body).backgroundImage` | `linear-gradient(rgb(110,72,170), …)` |
| No h-overflow | 375 / 768 / 1440px: `scrollWidth <= innerWidth` | true at all three |
| Reveals complete | instant jump to bottom → visible reveals | all visible |
| Resume served | md5 `public/resume.pdf` | `30408b07…` (until next resume rev) |
| Games intact | RPS round resolves; Minesweeper 81 cells beginner | scores/board update |

## Risks & tradeoffs

- **react-icons v4 pin** is load-bearing (brand icons). Upgrading needs custom SVGs for LinkedIn/GitHub — schedule only if a forced upgrade appears.
- **GitHub Pages pathPrefix** would touch every absolute href (`/resume.pdf`, `/` links, manifest icons). Netlify avoids this entirely (Task 4).
- **CI on push** needs the repo pushed with Phase 0 committed first, or CI fails on the same missing deps — order matters.
- **Linking PDF projects to wrong repos** (Task 5) is the honesty trap — `dfs`/`pdl` must not be presented as the ingestion/behavioral platform.
- **K8s claim before manifests** (Task 7) — resume must not claim Kubernetes until they merge and validate.

## Open questions

1. **Q1 Hosting:** Netlify (recommended) or GitHub Pages?
2. **Q2 Repo link visibility:** Should the two PDF-only projects show a "private repo" note, or stay link-free (current plan: link-free)?
3. **Q3 K8s scope:** manifests for coursework-portal (recommended — already stateless w/ health endpoint), HookRelay, or both?
4. **Q4 Push cadence:** is `D:\Work\portfolio` already a pushed git repo with a remote? (Check `git remote -v` before Phase 1 — determines whether Task 3's badge URL is live immediately.)

## Suggested execution order

Phase 0 (Tasks 1–2) → Task 3+4 (CI/deploy) → Task 5+6 (credibility links) → Task 12 (sync script, 10 min, do anytime) → Phase 3 as time allows → Task 7 when resume next updates.
