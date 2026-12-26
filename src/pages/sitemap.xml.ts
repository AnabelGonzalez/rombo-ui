import type { APIRoute } from 'astro';
import { guides, components } from '../site/docs';

export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://romboui.com');
  const paths = [
    '/',
    '/showcase/',
    '/privacy/',
    ...guides.map((g) => g.href),
    ...components.map((c) => `/docs/${c.slug}/`),
    '/examples/overprint/',
    '/examples/phase/',
    '/examples/relay/',
    '/examples/tarn/',
  ];

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, base).href}</loc></url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
