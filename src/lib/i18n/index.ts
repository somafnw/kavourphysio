import { derived, get } from 'svelte/store';
import { lang, type Lang } from '$lib/stores/lang';
import { el } from './el';
import { en } from './en';

const dict = { el, en };

export type TranslationKey = keyof typeof el;

/** Reactive translation — use as `$t('key')` in templates */
export const t = derived(lang, ($lang) => {
  return (key: TranslationKey): string => dict[$lang][key] ?? dict.el[key] ?? key;
});

export function tStatic(key: TranslationKey, current?: Lang): string {
  const l = current ?? get(lang);
  return dict[l][key] ?? dict.el[key] ?? key;
}

export function tObj<T extends Record<string, string>>(
  obj: { el: T; en: T },
  current?: Lang
): T {
  const l = current ?? get(lang);
  return obj[l];
}

/** Reactive bilingual object picker — use as `$pick(obj)` in templates */
export const pick = derived(lang, ($lang) => {
  return <T>(obj: { el: T; en: T }): T => obj[$lang];
});
