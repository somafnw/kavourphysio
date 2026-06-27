import { site } from '$lib/data/site';

export const seo = {
  siteUrl: `https://${site.domain}`,
  siteName: site.name,
  locale: 'el_GR',
  alternateLocale: 'en_US',
  defaultOgImage: `https://${site.domain}/assets/kavour.jpeg`,
  twitterHandle: '@kavourphysio',
  themeColor: '#1a2e28'
} as const;

export function absoluteUrl(path = ''): string {
  const base = seo.siteUrl.replace(/\/$/, '');
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
