import { build } from 'vite';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const serverOutput = path.resolve(root, 'output/prerender');
if (!serverOutput.startsWith(root + path.sep)) throw new Error('Build output must stay inside the project.');
await build();
await build({ build: { ssr: 'src/entry-server.tsx', outDir: serverOutput, emptyOutDir: true }, logLevel: 'warn' });
const { render, pageRoutes, sitemap, siteOrigin } = await import(pathToFileURL(path.join(serverOutput, 'entry-server.js')).href);
const template = await fs.readFile('dist/index.html', 'utf8');
if (!template.includes('<!--seo:start-->') || !template.includes('<div id="root"></div>')) throw new Error('Prerender template markers are missing.');

function documentFor(route) {
  const { markup, head } = render(route);
  return template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root" data-route="${route}">${markup}</div>`);
}
for (const page of pageRoutes) {
  const directory = page.path === '/' ? path.resolve('dist') : path.resolve('dist', page.path.slice(1));
  if (!directory.startsWith(path.resolve('dist') + path.sep) && directory !== path.resolve('dist')) throw new Error('Invalid page output path.');
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, 'index.html'), documentFor(page.path));
}
await fs.writeFile('dist/404.html', documentFor('/404'));
const xml = sitemap();
await fs.writeFile('dist/sitemap.xml', xml);
await fs.writeFile('public/sitemap.xml', xml);
const robots = `User-agent: *\nAllow: /\n\nSitemap: ${siteOrigin}/sitemap.xml\n`;
await fs.writeFile('dist/robots.txt', robots);
await fs.writeFile('public/robots.txt', robots);
console.log(`Pre-rendered ${pageRoutes.length} pages and 404.html; generated canonical sitemap.`);
