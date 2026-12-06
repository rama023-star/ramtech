import { renderToString } from 'react-dom/server';
import { App } from './App';
import { getPageSEO, pageRoutes } from './data/pageRoutes';
import { parseRouteString } from './utils/routes';
import { buildPageSEO, renderSEOHead } from './utils/seoManager';

export { pageRoutes, getPageSEO } from './data/pageRoutes';
export { parseRouteString, normalizeRoute, legacyTarget } from './utils/routes';
export const siteOrigin = new URL(buildPageSEO(getPageSEO('/')).url).origin;

export function render(route: string) {
  const { pathname } = parseRouteString(route);
  return { markup: renderToString(<App initialRoute={route} />), head: renderSEOHead(getPageSEO(pathname)) };
}

export function sitemap() {
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    pageRoutes.filter((p) => !p.noindex).map((p) => `<url><loc>${siteOrigin}${p.path}</loc></url>`).join('\n') + '\n</urlset>\n';
}
