import { browser } from '$app/environment';
import { writable } from 'svelte/store';

export type Lang = 'el' | 'en';

function createLangStore() {
  const initial: Lang = browser
    ? ((localStorage.getItem('lang') as Lang) || 'el')
    : 'el';

  const { subscribe, set, update } = writable<Lang>(initial);

  return {
    subscribe,
    set(lang: Lang) {
      if (browser) {
        localStorage.setItem('lang', lang);
        document.documentElement.lang = lang;
      }
      set(lang);
    },
    toggle() {
      update((l) => {
        const next = l === 'el' ? 'en' : 'el';
        if (browser) {
          localStorage.setItem('lang', next);
          document.documentElement.lang = next;
        }
        return next;
      });
    }
  };
}

export const lang = createLangStore();
