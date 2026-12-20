import type { APIRoute } from 'astro';
import { GUIDES } from '../data/guides';

export const GET: APIRoute = ({ site }) => {
  const base = (site?.toString() || 'https://poe2quests.github.io').replace(/\/$/, '');
  const lastmod = '2026-12-20';

  const pairs = [
    { en: `${base}/`, ko: `${base}/kr/`, priority: '1.0' },
    ...GUIDES.map((g) => ({
      en: `${base}/guides/${g.slug}/`,
      ko: `${base}/kr/guides/${g.slug}/`,
      priority: '0.8',
    })),
  ];

  const urls = pairs.flatMap(({ en, ko, priority }) => [
    `  <url>
    <loc>${en}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="ko" href="${ko}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`,
    `  <url>
    <loc>${ko}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="ko" href="${ko}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
  </url>`,
  ]);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
