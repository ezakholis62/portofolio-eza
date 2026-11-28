'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Bi } from './content';

export type Lang = 'id' | 'en';
export type Theme = 'dark' | 'light';

type SiteContextValue = {
  lang: Lang;
  theme: Theme;
  ready: boolean;
  setLang: (lang: Lang) => void;
  setTheme: (theme: Theme) => void;
  toggleLang: () => void;
  toggleTheme: () => void;
  t: (value?: Bi | string) => string;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('id');
  const [theme, setThemeState] = useState<Theme>('dark');
  const [ready, setReady] = useState(false);

  // read saved preferences after mount (the inline <head> script already
  // applied the theme to <html> so there is no flash)
  useEffect(() => {
    let savedLang: Lang = 'id';
    let savedTheme: Theme = 'dark';
    try {
      const l = window.localStorage.getItem('site-lang');
      if (l === 'en' || l === 'id') savedLang = l;
      const th = window.localStorage.getItem('site-theme');
      if (th === 'light' || th === 'dark') {
        savedTheme = th;
      } else {
        savedTheme = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      }
    } catch {
      /* storage blocked */
    }
    setLangState(savedLang);
    setThemeState(savedTheme);
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('site-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme, ready]);

  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('site-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang, ready]);

  const t = useCallback(
    (value?: Bi | string) => {
      if (!value) return '';
      if (typeof value === 'string') return value;
      return value[lang];
    },
    [lang],
  );

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      theme,
      ready,
      setLang: setLangState,
      setTheme: setThemeState,
      toggleLang: () => setLangState((prev) => (prev === 'id' ? 'en' : 'id')),
      toggleTheme: () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark')),
      t,
    }),
    [lang, theme, ready, t],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
