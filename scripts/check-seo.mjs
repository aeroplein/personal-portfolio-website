// Verifies that the production build is readable without running JavaScript.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const SITE = 'https://pelinzeynepkaya.com';
const read = (file) => {
  assert.ok(existsSync(`dist/${file}`), `dist/${file} is missing`);
  return readFileSync(`dist/${file}`, 'utf8');
};

const pages = [
  { file: 'index.html', url: `${SITE}/`, type: 'Person', heading: 'I make the' },
  {
    file: 'journal/room-not-resume.html',
    url: `${SITE}/journal/room-not-resume`,
    type: 'BlogPosting',
    heading: 'Building a portfolio that feels like a room',
  },
];

const titles = new Set();
for (const page of pages) {
  const html = read(page.file);
  const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
  assert.ok(title, `${page.file}: no title`);
  titles.add(title);
  assert.equal(html.match(/<title>/g).length, 1, `${page.file}: duplicate title`);
  assert.match(html, /<meta name="description" content="[^"]{50,}"/, `${page.file}: description`);
  assert.ok(html.includes(`<link rel="canonical" href="${page.url}"`), `${page.file}: canonical`);
  assert.ok(html.includes(`<meta property="og:image" content="${SITE}/og-image.png"`), `${page.file}: og:image`);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/, `${page.file}: twitter card`);
  const json = /<script type="application\/ld\+json">(.*?)<\/script>/s.exec(html)?.[1];
  assert.ok(json, `${page.file}: no structured data`);
  assert.equal(JSON.parse(json)['@type'], page.type, `${page.file}: structured data type`);
  assert.match(html, /<h1[\s>]/, `${page.file}: no prerendered h1`);
  assert.ok(html.includes(page.heading), `${page.file}: heading text missing`);
}
assert.equal(titles.size, pages.length, 'every page needs its own title');

assert.ok(read('index.html').includes('href="/journal/room-not-resume"'), 'home must link to the article');
assert.ok(read('robots.txt').includes(`Sitemap: ${SITE}/sitemap.xml`), 'robots.txt: sitemap line');
const sitemap = read('sitemap.xml');
for (const page of pages) assert.ok(sitemap.includes(`<loc>${page.url}</loc>`), `sitemap: ${page.url}`);
assert.ok(existsSync('dist/og-image.png'), 'dist/og-image.png is missing');

console.log('SEO check passed');
