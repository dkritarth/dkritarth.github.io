/**
 * Worker for dkritarth.com (route dkritarth.com/*). Every request runs this script:
 *
 *   portfolio routes           -> the React SPA from dist/ (index.html for any sub-path)
 *   files that exist in dist/  -> served from dist/ (/assets/..., /data/..., sitemap.xml)
 *   anything else              -> passed through to GitHub Pages, which still hosts the
 *                                 project sites at dkritarth.com/<repo>/ (scopewatch,
 *                                 Vellum, FreeFlow, ...). New project repos work with
 *                                 no change here, as long as their name isn't a
 *                                 portfolio route.
 */

// First path segments owned by the portfolio SPA (see useSiteRoute.ts; notes/education are legacy aliases).
const SITE_ROUTES = new Set(['', 'about', 'research', 'publications', 'projects', 'news', 'blog', 'notes', 'education']);

function serveSpaShell(request, env) {
  return env.ASSETS.fetch(new Request(new URL('/', request.url), request));
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const first = pathname.split('/').filter(Boolean)[0] ?? '';
    if (SITE_ROUTES.has(first)) {
      // Portfolio page: a real file if one exists, otherwise the SPA shell (200).
      const asset = await env.ASSETS.fetch(request);
      return asset.status === 404 ? serveSpaShell(request, env) : asset;
    }

    const asset = await env.ASSETS.fetch(request);
    if (asset.status !== 404) return asset;

    // Not ours: hand off to GitHub Pages (the zone's origin) for project sites.
    return fetch(request);
  },
};
