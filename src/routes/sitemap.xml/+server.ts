import { services } from '$lib/data/services';
import { absoluteUrl } from '$lib/seo/config';

export const prerender = true;

const staticPaths = ['', '/about', '/approach', '/contact', '/services'];

export function GET() {
  const urls = [
    ...staticPaths.map((path) => ({ path, priority: path === '' ? '1.0' : '0.8' })),
    ...services.map((service) => ({
      path: `/services/${service.slug}`,
      priority: '0.7'
    }))
  ];

  const lastmod = new Date().toISOString().slice(0, 10);

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, priority }) => `  <url>
    <loc>${absoluteUrl(path)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400'
    }
  });
}
