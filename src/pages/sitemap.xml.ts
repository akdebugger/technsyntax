import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { SERVICES } from '../data/services';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const staticPaths = [
    '',
    '/services',
    '/solutions',
    '/case-studies',
    '/pricing',
    '/training',
    '/about',
    '/blog',
    '/contact',
    '/faq',
    '/privacy',
    '/terms',
    '/cookies',
  ];

  const allPaths = [
    ...staticPaths,
    ...SERVICES.map((s) => `/services/${s.slug}`),
    ...posts.map((p) => `/blog/${p.id}`),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPaths
  .map(
    (p) => `  <url>
    <loc>${SITE.url}${p}</loc>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
