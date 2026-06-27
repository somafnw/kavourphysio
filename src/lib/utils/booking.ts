import { site } from '$lib/data/site';

/** Resolves the book CTA href (hash-only when already on /contact). */
export function getBookHref(pathname = ''): string {
  const { bookUrl } = site;
  if (pathname === '/contact' && bookUrl.startsWith('/') && bookUrl.includes('#')) {
    return bookUrl.slice(bookUrl.indexOf('#'));
  }
  return bookUrl;
}
