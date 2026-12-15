import { useCallback, useState, type ReactNode } from 'react';

// Keep the original recruiting entry point when returning from a case.
export const homeUrl = new URLSearchParams(location.search).get('focus') === 'ops' ? '/?focus=ops' : '/';

export type Lang = 'en' | 'zh';

/** Every visible string has both languages; a missing one is a type error. */
export type Bi = { en: ReactNode; zh: ReactNode };

export function useLang() {
  const [lang, setState] = useState<Lang>(() => (document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en'));
  const setLang = useCallback((l: Lang) => {
    if (location.hash === '#en' || location.hash === '#zh') {
      history.replaceState(history.state, '', location.pathname + location.search + '#' + l);
    }
    document.documentElement.setAttribute('data-lang', l);
    document.documentElement.lang = l === 'zh' ? 'zh-CN' : 'en';
    try { localStorage.setItem('lang', l); } catch (e) { /* storage blocked */ }
    setState(l);
  }, []);
  return [lang, setLang] as const;
}
