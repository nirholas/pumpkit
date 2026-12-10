// Writes public/sitemap.xml from the same sources the site renders:
// the static routes in src/main.tsx plus every markdown file that
// src/lib/content.ts loads (docs/*.md, docs/guides/*.md, tutorials/*.md).
// Runs automatically before `npm run build` (the "prebuild" script).

import { readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://pumpk.it';
const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..', '..');

function slugs(dir) {
    return readdirSync(join(root, dir), { withFileTypes: true })
        .filter((e) => e.isFile() && e.name.endsWith('.md') && e.name !== 'README.md')
        .map((e) => e.name.replace(/\.md$/, ''))
        .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

const paths = [
    '/',
    '/docs',
    '/docs/browse',
    ...[...slugs('docs'), ...slugs('docs/guides')].map((s) => `/docs/browse/${s}`),
    '/tutorials',
    ...slugs('tutorials').map((s) => `/tutorials/${s}`),
    '/packages',
    '/create',
];

const urls = [...new Set(paths)].map((p) => `  <url><loc>${ORIGIN}${p}</loc></url>`).join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

writeFileSync(join(here, '..', 'public', 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${new Set(paths).size} URLs`);
