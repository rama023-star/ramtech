export interface ParsedRoute {
  pathname: string;
  query: Record<string, string>;
  anchor: string;
}

export function normalizeRoute(target: string): string {
  const raw = target.startsWith('#/') ? target.slice(1) : target;
  const url = new URL(raw.startsWith('/') ? raw : `/${raw}`, 'https://route.invalid');
  return (url.pathname.replace(/\/+$/, '') || '/') + url.search + url.hash;
}

export function parseRouteString(target: string): ParsedRoute {
  const url = new URL(normalizeRoute(target), 'https://route.invalid');
  let anchor = url.hash.slice(1);
  try { anchor = decodeURIComponent(anchor); } catch { /* Retain malformed anchors as text. */ }
  return { pathname: url.pathname, query: Object.fromEntries(url.searchParams), anchor };
}

export function legacyTarget(hash: string): string | null {
  return hash.startsWith('#/') ? normalizeRoute(hash.slice(1)) : null;
}

export function readBrowserRoute(): string {
  return legacyTarget(window.location.hash) ?? normalizeRoute(window.location.pathname + window.location.search + window.location.hash);
}
