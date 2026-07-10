/**
 * Writes src/public/robots.txt and src/public/sitemap.xml for production.
 * Run after localized HTML is generated (npm prebuild).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { SITE_ORIGIN, NON_EN_LOCALES } from '../site.config.mjs';
import { TOUR_ORDER } from '../assets/js/tours-data.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..', '..');
const publicDir = path.join(root, 'src', 'public');

function escapeXml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function collectUrls() {
  const o = SITE_ORIGIN.replace(/\/$/, '');
  const list = [];

  list.push(`${o}/`);
  for (const lc of NON_EN_LOCALES) list.push(`${o}/${lc}/`);

  const staticPages = ['contact.html', 'faqs.html', 'privacy-policy.html'];
  for (const f of staticPages) {
    list.push(`${o}/${f}`);
    for (const lc of NON_EN_LOCALES) list.push(`${o}/${lc}/${f}`);
  }

  for (const slug of TOUR_ORDER) {
    list.push(`${o}/trip-${slug}.html`);
    for (const lc of NON_EN_LOCALES) list.push(`${o}/${lc}/trip-${slug}.html`);
  }

  return list;
}

function buildSitemap(urls) {
  const lastmod = new Date().toISOString().split('T')[0];
  const body = urls
    .map(
      (loc) =>
        `  <url>\n    <loc>${escapeXml(loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}

function buildRobots() {
  const o = SITE_ORIGIN.replace(/\/$/, '');
  return `User-agent: *
Allow: /

Sitemap: ${o}/sitemap.xml
`;
}

fs.mkdirSync(publicDir, { recursive: true });
const urls = collectUrls();
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemap(urls), 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), buildRobots(), 'utf8');
console.log('Wrote src/public/sitemap.xml (' + urls.length + ' URLs)');
console.log('Wrote src/public/robots.txt');
