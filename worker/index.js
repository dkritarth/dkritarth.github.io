/**
 * Worker for dkritarth.com (route dkritarth.com/*). Every request runs this script:
 *
 *   portfolio routes           -> the React SPA from dist/ (index.html for any sub-path)
 *   files that exist in dist/  -> served from dist/ (/assets/..., /data/..., sitemap.xml)
 *   /api/ask                   -> the floating Ask widget (see ask.js)
 *   anything else              -> passed through to GitHub Pages, which still hosts the
 *                                 project sites at dkritarth.com/<repo>/ (scopewatch,
 *                                 Vellum, FreeFlow, ...). New project repos work with
 *                                 no change here, as long as their name isn't a
 *                                 portfolio route.
 */

import { handleAsk } from './ask.js';

// First path segments owned by the portfolio SPA (see useSiteRoute.ts; notes/education are legacy aliases).
const SITE_ROUTES = new Set(['', 'about', 'research', 'publications', 'projects', 'news', 'blog', 'notes', 'education']);

// Folders that only exist in dist/. A missing file here is a real 404, never a pass-through:
// GitHub Pages still holds an old build of this site, so passing through would serve stale
// files that were deleted on purpose (e.g. the old resume PDF).
const OWNED_FOLDERS = new Set(['data', 'assets']);

function serveSpaShell(request, env) {
  return env.ASSETS.fetch(new Request(new URL('/', request.url), request));
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/ask') return handleAsk(request, env);

    const first = pathname.split('/').filter(Boolean)[0] ?? '';
    if (SITE_ROUTES.has(first)) {
      // Portfolio page: a real file if one exists, otherwise the SPA shell (200).
      const asset = await env.ASSETS.fetch(request);
      return asset.status === 404 ? serveSpaShell(request, env) : asset;
    }

    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404 || OWNED_FOLDERS.has(first)) return asset;

    // Not ours: hand off to GitHub Pages (the zone's origin) for project sites.
    return fetch(request);
  },
};
