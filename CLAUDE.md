# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # dev server at http://localhost:3000
npm run dev:worker # Worker at :8787, needed for the Ask widget; run it next to `npm run dev`
npm run build      # vite build + postbuild SEO script (sitemap, 404.html)
npm run preview    # serve the built dist/ locally
npm run deploy     # manual deploy: build, then `wrangler deploy` to Cloudflare (CI normally does this)
```

There are no tests and no linter config in this repo.

## Architecture

**Stack:** React 19 + TypeScript + Vite, served at `dkritarth.com` by a Cloudflare Worker with static assets (`wrangler.jsonc`, Worker `dkritarth-site`, route `dkritarth.com/*`).

**Deployment is automatic:** every push to `main` runs `.github/workflows/deploy-cloudflare.yml` (npm ci, build, `wrangler deploy`), using the `CLOUDFLARE_API_TOKEN` repo secret. The Worker script (`worker/index.js`) runs on every request:
- Portfolio routes (first path segment in `SITE_ROUTES`: about, research, publications, projects, news, blog, plus legacy notes/education): a file from `dist/` if it exists, else `index.html` with a 200.
- Other files in `dist/` (`/assets/`, `/data/`, `sitemap.xml`, ...): served as is.
- Anything else goes to the zone origin, **GitHub Pages**, which still hosts the project sites at `dkritarth.com/<repo>/` (scopewatch, Vellum, FreeFlow, context-kernel, PaddockPsychRL, skills-personal, CSE-840-Demo). Keep the DNS records pointing at GitHub and keep GitHub Pages enabled on `dkritarth.github.io` with custom domain `dkritarth.com`, or those break. If you add a portfolio route, add it to `SITE_ROUTES` too, and never name a route the same as a project repo.

### Routing

There is no React Router. `useSiteRoute.ts` implements a custom SPA router using `window.location.pathname` and the browser `popstate` event. Navigation is done with `history.pushState` (not `<Link>` or `<Navigate>`). `parsePathname` maps `/notes` → `news` and `/education` → `about` (legacy aliases; `/education/` is rewritten to `/about/#education`), and migrates legacy hash URLs (`#/about`) to path URLs on first load. `App.tsx` scrolls to the `#hash` target after navigation; Research's collapsed "Previous research" section opens itself when the hash points inside it.

### Content data flow

All site content lives in a handful of source-of-truth files:

| File | Purpose |
|---|---|
| `constants.tsx` | All biographical, research, project, education, and skills data. Also exports `NAV_LINKS` and utility functions like `getNewsByYear()`. |
| `newsItems.ts` | `NEWS_ITEMS` array — the News/timeline page data. |
| `pengCredly.ts` | `CredlyBadge` objects for UB ELN Mentored Research micro-credentials. |
| `types.ts` | All shared TypeScript interfaces (`SitePage`, `ResearchPlacement`, `ResearchSubproject`, `Project`, `NewsItem`, `CredlyBadge`, etc.). |
| `seoMeta.ts` | Per-route titles, descriptions, canonical URLs, OG tags, and JSON-LD structured data. Applied client-side via `applyPageSeo(page)` called in `App.tsx`'s `useEffect`. |
| `siteUrls.ts` | Cross-site URLs; swaps to localhost ports when `hostname === 'localhost'`. |

When adding or updating content (new publication, news item, project, etc.), edit `constants.tsx` or `newsItems.ts` — pages read from these directly and do not have their own state.

### SEO / build pipeline

`scripts/postbuild-seo.mjs` runs after `vite build` and:
- Writes `dist/sitemap.xml` and `public/sitemap.xml`
- Writes `dist/404.html`, a legacy GitHub Pages SPA fallback. The Cloudflare Worker doesn't use it.

If you add a new route (new `SitePage` value), update `ROUTES` in `postbuild-seo.mjs`, `PAGE_PATHS` and `SEO` in `seoMeta.ts`, the switch in `App.tsx`, `ALLOWED_PAGES` in `useSiteRoute.ts`, and `SITE_ROUTES` in `worker/index.js`.

### Worker

Worker changes: edit `worker/index.js`. They ship automatically on push to `main`.

### Ask widget

The floating chat button on every page (`components/AskWidget.tsx`) posts to `/api/ask` (`worker/ask.js`), which calls Gemini with a fact sheet built from the site content. `scripts/build-ask-context.mjs` regenerates `worker/askContext.generated.js` on every build, so content edits reach it automatically. `scripts/ask-context-entry.ts` controls what goes in, including the glossary: only public content, no phone number, no unpublished papers. The key is `GEMINI_API_KEY`: `.dev.vars` locally, a Worker secret in production. Never put it in `vite.config.ts` or any browser code.

### Theming

Light/dark mode is class-based (`html.dark`). The `ink-*`, `surface` and `deep` colors in the Tailwind config (`index.html`) are CSS variables, so existing `text-ink-*` / `bg-ink-*` classes flip automatically; use `bg-surface` instead of `bg-white`, and `text-ink-50` (not `text-white`) on `bg-ink-900` buttons. Always-dark elements (footer, image overlays, code blocks) use `bg-deep` or `bg-black/*`. The header toggle switches light/dark only. `theme.ts` follows the OS setting until the visitor clicks, then saves the choice in `localStorage` under `theme`; an inline script in `index.html` applies it before first paint.

### Background drawings

Thin line drawings, decoration only: `ForecastLines` and `ContourLines` (Home), `WaveSurface` (page headings, the gap on About, the Blog background), `RibbonBackdrop` (News background), `RingBackdrop` (Projects background), `TangleLine` (Blog heading), `WindField` (above the footer on every page), `PostArt` (behind blog cards and posts, chosen by the post's `art` field). `useAnimatedPaths` runs the SVG ones; everything pauses off screen and stays still with reduced motion. Keep them out from behind bare body text: `Section` takes `decoration` for the heading and `backdrop` for the area behind solid cards.

### Typography

One family, Space Grotesk, is used for headings (`font-serif` class, kept for historical reasons) and body (`font-sans`). Both come from CSS variables in `index.html` (`--font-display`, `--font-body`); swap a pairing by changing them and the Google Fonts `<link>` together. Inline links use the amber `text-accent` color (variable `--accent`, darker in light mode for contrast); cards are thin-bordered `rounded-lg`/`rounded-xl` boxes.

### Static assets

Images and PDFs live under `public/data/`:
- `public/data/news/<id>/` — news timeline photos (id matches `NewsItem.id`)
- `public/data/research/<id>/` — research figures (id matches `ResearchSubproject.id`)
- `public/data/projects/<slug>/` — project screenshots (slug matches `Project.slug`)
- `public/data/CV%20-%20Kritarth%20Dandapat.pdf` (the only PDF download; there is no separate resume)

`newsItems.ts` exports `newsImagePath(id, file)` and `newsMedia(file)` helpers for building correct `/data/news/...` paths.

### Components

`components/` contains shared UI pieces. `pages/` contains one file per route; each page imports directly from `constants.tsx` / `newsItems.ts` and composes components. `PageLayout` and `Header`/`Footer` provide the shell; `Section` is the standard content wrapper.
