import { journalEntries } from './data';
import type { JournalEntry } from './types';

export const SITE_URL = 'https://pelinzeynepkaya.com';
const AUTHOR = 'Pelin Zeynep Kaya';
const HOME_TITLE = `${AUTHOR} — Backend, Systems & ML Portfolio`;
const HOME_DESCRIPTION =
  'Computer engineering portfolio of Pelin Zeynep Kaya: backend engineering, systems programming, developer tools and applied machine learning projects.';

const person = {
  '@type': 'Person',
  name: AUTHOR,
  url: `${SITE_URL}/`,
  sameAs: ['https://github.com/aeroplein', 'https://linkedin.com/in/pelinzeynepkaya'],
};

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  type: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

export const publishedEntries = journalEntries.filter(
  (entry): entry is JournalEntry & { slug: string } => Boolean(entry.slug),
);

export const pagePaths = ['/', ...publishedEntries.map((entry) => `/journal/${entry.slug}`)];

export function getPageMeta(path: string): PageMeta {
  const entry = publishedEntries.find((item) => path === `/journal/${item.slug}`);

  if (entry) {
    return {
      path,
      title: `${entry.title} | ${AUTHOR}`,
      description: entry.excerpt,
      type: 'article',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: entry.title,
        description: entry.excerpt,
        url: `${SITE_URL}${path}`,
        author: person,
      },
    };
  }

  return {
    path: '/',
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    type: 'website',
    jsonLd: { '@context': 'https://schema.org', ...person, description: HOME_DESCRIPTION },
  };
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function renderHead(meta: PageMeta) {
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  const url = `${SITE_URL}${meta.path}`;
  const image = `${SITE_URL}/og-image.png`;

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    `<meta property="og:site_name" content="${AUTHOR}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].join('\n    ');
}
