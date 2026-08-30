import { site } from '$lib/data/site';

export const seo = {
  siteUrl: `https://${site.domain}`,
  siteName: site.name,
  locale: 'el_GR',
  alternateLocale: 'en_US',
  defaultOgImage: `https://${site.domain}/assets/kavour.jpeg`,
  twitterHandle: '@kavourphysio',
  themeColor: '#1a2e28',
  keywords:
    'φυσικοθεραπεία πατήσια, φυσικοθεραπεία γαλάτσι, φυσικοθεραπεια πατησια, fysikotherapia patisia, physiotherapy patisia, physiotherapy galatsi, χειροπρακτική πατήσια, βιοϊατρικός βελονισμός πατήσια, cryo t-shock, μαγνητικά κύματα φυσικοθεραπεία, kavour physio, EOPYY physiotherapy, ΕΟΠΥΥ φυσικοθεραπεία, ιδιωτικές ασφάλειες φυσικοθεραπεία'
} as const;

export function absoluteUrl(path = ''): string {
  const base = seo.siteUrl.replace(/\/$/, '');
  if (!path || path === '/') return `${base}/`;
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
