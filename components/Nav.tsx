'use client';

import { useCallback, useEffect, useState } from 'react';
import { nav, profile, ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { scrollToSection, lockScroll } from '@/lib/scroll';
import SearchDialog from './SearchDialog';
import {
  IconSearch,
  IconSun,
  IconMoon,
  IconMenu,
  IconClose,
  IconArrowUpRight,
} from './Icons';

export default function Nav() {
  const { t, lang, theme, toggleLang, toggleTheme } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      setHidden(y > last + 4 && y > 340 && !mobileOpen);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) setHidden(false);
  }, [mobileOpen]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 },
    );
    nav.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (key === 'escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const locked = mobileOpen || searchOpen;
    document.body.classList.toggle('no-scroll', locked);
    lockScroll(locked);
  }, [mobileOpen, searchOpen]);

  const go = useCallback((id: string) => {
    setMobileOpen(false);
    setSearchOpen(false);
    window.setTimeout(() => scrollToSection(id), 60);
  }, []);

  const isDark = theme === 'dark';

  return (
    <>
      <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${hidden ? ' is-hidden' : ''}`}>
        <div className="nav-pill">
          <a
            className="brand"
            href="#home"
            onClick={(event) => {
              event.preventDefault();
              go('home');
            }}
          >
            <span className="brand-mark">R</span>
            <span>{profile.shortName}</span>
            <span className="brand-sub">X PPLG B</span>
          </a>

          <nav className="nav-links" aria-label="Navigasi utama">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? 'is-active' : ''}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.id);
                }}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label={t(ui.searchLabel)}
            >
              <IconSearch />
              <span>{t(ui.searchOpen)}</span>
              <kbd>⌘K</kbd>
            </button>

            <button
              type="button"
              className="lang-toggle"
              data-lang={lang}
              onClick={toggleLang}
              aria-label={t(ui.langLabel)}
              title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            >
              <span className={lang === 'id' ? 'is-on' : ''}>ID</span>
              <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? t(ui.themeLight) : t(ui.themeDark)}
              title={isDark ? t(ui.themeLight) : t(ui.themeDark)}
            >
              {isDark ? <IconSun /> : <IconMoon />}
            </button>

            <button
              type="button"
              className="icon-btn menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label={t(ui.menu)}
              aria-expanded={mobileOpen}
            >
              <IconMenu />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-sheet${mobileOpen ? ' is-open' : ''}`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <div className="mobile-sheet-top">
          <span className="brand">
            <span className="brand-mark">R</span>
            <span>{profile.shortName}</span>
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileOpen(false)}
            aria-label={t(ui.close)}
          >
            <IconClose />
          </button>
        </div>

        <nav aria-label="Navigasi mobile">
          {nav.map((item, index) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
            >
              {t(item.label)}
              <small>0{index + 1}</small>
            </a>
          ))}
        </nav>

        <div className="mobile-sheet-foot">
          <button type="button" className="btn btn-ghost" onClick={toggleTheme}>
            {isDark ? <IconSun /> : <IconMoon />}
            {isDark ? t(ui.themeLight) : t(ui.themeDark)}
          </button>
          <button type="button" className="btn btn-ghost" onClick={toggleLang}>
            {lang === 'id' ? 'English' : 'Indonesia'}
          </button>
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>
            {t(profile.className)}
            <IconArrowUpRight />
          </a>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={go} />
    </>
  );
}
