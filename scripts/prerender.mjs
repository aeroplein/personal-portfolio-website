// Writes one static HTML file per public page, plus the sitemap.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pagePaths, render, SITE_URL } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');

for (const path of pagePaths) {
  const { head, html } = render(path);
  // Function replacements keep "$" in page text from being read as a pattern.
  const page = template
    .replace(/<!--head-start-->.*<!--head-end-->/s, () => head)
    .replace('<!--app-html-->', () => html);
  const file = path === '/' ? 'dist/index.html' : `dist${path}.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
}

const urls = pagePaths.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n');
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
