import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pageRoutes, getPageSEO, parseRouteString, normalizeRoute, legacyTarget, render, siteOrigin } from '../output/prerender/entry-server.js';
import { createPreviewServer } from '../scripts/preview.mjs';

test('production domain, crawler files and Cloudflare routing agree', async () => {
  assert.equal(siteOrigin, 'https://ramtechsoln.com');
  const config = JSON.parse(await fs.readFile('wrangler.jsonc', 'utf8'));
  assert.equal(config.assets.directory, './dist');
  assert.equal(config.assets.html_handling, 'drop-trailing-slash');
  assert.equal(config.assets.not_found_handling, '404-page');
  assert.ok(config.routes.some(r => r.pattern === new URL(siteOrigin).hostname && r.custom_domain));
  assert.match(await fs.readFile('dist/robots.txt', 'utf8'), /Sitemap: https:\/\/ramtechsoln\.com\/sitemap\.xml/);
  assert.ok((await fs.readFile('dist/_headers', 'utf8')).includes('max-age=31536000, immutable'));
});

test('legacy routes retain inquiry context and nested anchors', () => {
  assert.equal(legacyTarget('#/contact?tab=demo&product=RAM%20Sports'), '/contact?tab=demo&product=RAM%20Sports');
  assert.equal(legacyTarget('#main-content'), null);
  assert.deepEqual(parseRouteString('/contact/?tab=quote&service=Networking#main-content'), {
    pathname: '/contact', query: { tab: 'quote', service: 'Networking' }, anchor: 'main-content',
  });
  assert.equal(normalizeRoute('/products/'), '/products');
});

test('unknown routes never inherit another page or legal document', () => {
  for (const route of ['/services/missing', '/products/missing', '/portfolio/missing', '/insights/missing', '/legal/missing']) {
    assert.equal(getPageSEO(route).noindex, true);
    const { markup, head } = render(route);
    assert.match(markup, /404 — Page Not Found/);
    assert.match(head, /noindex, follow/);
    assert.doesNotMatch(markup, /LEGAL DRAFT/);
  }
});

test('search metadata distinguishes products and keeps editorial headings intact', () => {
  const indexable = pageRoutes.filter(page => !page.noindex);
  assert.equal(new Set(indexable.map(page => page.title)).size, indexable.length, 'Search titles must be unique');
  assert.equal(new Set(indexable.map(page => page.description)).size, indexable.length, 'Descriptions must be unique');
  assert.match(getPageSEO('/products/ram-crm').title, /CRM.*Customer.*sales/i);
  assert.match(getPageSEO('/products/ram-automation').title, /in development/i);
  assert.match(getPageSEO('/products/ram-sports').title, /planned/i);
  const article = '/insights/practical-ai-workflow-automation-without-hype';
  const { markup, head } = render(article);
  const graph = JSON.parse(head.match(/type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const headline = graph['@graph'].find(node => node['@type'] === 'TechArticle').headline;
  assert.notEqual(headline, getPageSEO(article).title);
  assert.match(markup, /Moving Beyond Hype to Measurable ROI/);
});

for (const page of pageRoutes) test(`pre-rendered document: ${page.path}`, async () => {
  const file = page.path === '/' ? 'dist/index.html' : path.join('dist', page.path.slice(1), 'index.html');
  const html = await fs.readFile(file, 'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(html, new RegExp(`data-route="${page.path}"`));
  assert.ok(html.includes(`rel="canonical" href="${siteOrigin}${page.path}"`));
  assert.ok(html.includes('property="og:image"'));
  assert.ok(html.includes('property="og:url"'));
  assert.ok(html.includes('name="twitter:image"'));
  assert.equal(/href=["']#\//.test(html), false, `${page.path} has a legacy page link`);
  assert.doesNotMatch(html, /config-modal-title/);
  assert.ok(html.includes(page.noindex ? 'noindex, follow' : 'index, follow'));
  assert.equal((html.match(/rel="canonical"/g) ?? []).length, 1);
  for (const match of html.matchAll(/href="(\/[^\"]*)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    const pathname = new URL(href, siteOrigin).pathname;
    if (pageRoutes.some(p => p.path === pathname)) continue;
    await fs.access(path.join('dist', pathname.slice(1)));
  }
  const graph = JSON.parse(html.match(/<script id="ramtech-json-ld" type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.ok(graph['@graph'].some(n => n['@type'] === 'Organization'));
  const website = graph['@graph'].find(n => n['@type'] === 'WebSite');
  assert.equal(website.name, 'RAM TECH');
  assert.equal(website.url, `${siteOrigin}/`);
  const webPage = graph['@graph'].find(n => n['@type'] === 'WebPage');
  assert.equal(webPage.url, `${siteOrigin}${page.path}`);
  assert.equal(webPage.isPartOf['@id'], website['@id']);
  const ids = graph['@graph'].map(node => node['@id']);
  assert.equal(new Set(ids).size, ids.length, 'Structured data node identifiers must be unique');
  const checkReferences = value => {
    if (!value || typeof value !== 'object') return;
    if (value['@id']) assert.ok(ids.includes(value['@id']), `Unresolved structured data reference: ${value['@id']}`);
    Object.values(value).forEach(checkReferences);
  };
  checkReferences(graph);
  if (page.schemaType === 'Article') {
    assert.ok(graph['@graph'].some(n => n['@type'] === 'TechArticle' && n.mainEntityOfPage === `${siteOrigin}${page.path}`));
    assert.ok(html.includes('property="og:type" content="article"'));
  }
  if (page.path === '/contact') assert.match(html, /<fieldset disabled=""/);
  assert.match(html, /<button type="submit" disabled=""/);
});

test('sitemap matches every indexable page exactly once', async () => {
  const xml = await fs.readFile('dist/sitemap.xml', 'utf8');
  const locations = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  assert.deepEqual(locations.sort(), pageRoutes.filter(p => !p.noindex).map(p => `${siteOrigin}${p.path}`).sort());
  assert.doesNotMatch(xml, /#/);
});

test('static preview serves clean routes, assets and actual HTTP 404s', async () => {
  const server = createPreviewServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const page of pageRoutes) {
      const response = await fetch(base + page.path);
      assert.equal(response.status, 200, page.path);
      await response.arrayBuffer();
    }
    const missing = await fetch(base + '/products/no-such-product');
    assert.equal(missing.status, 404);
    assert.match(await missing.text(), /404 — Page Not Found/);
    const image = await fetch(base + '/previews/thunders-hc-website.png');
    assert.equal(image.status, 200);
    assert.equal(image.headers.get('content-type'), 'image/png');
    await image.arrayBuffer();
  } finally { await new Promise(resolve => server.close(resolve)); }
});
