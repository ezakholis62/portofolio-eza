'use client';

type ScrollInstance = {
  scrollTo?: (target: unknown, options?: Record<string, unknown>) => void;
  stop?: () => void;
  start?: () => void;
  lenisInstance?: { stop: () => void; start: () => void } | null;
};

export const scrollRef: { current: ScrollInstance | null } = { current: null };

/**
 * Smooth-scroll ke sebuah section.
 * Sengaja `offset: 0` karena jarak aman dari navbar sudah diatur CSS
 * (`section[id] { scroll-margin-top: 96px }`) dan dihormati oleh Locomotive Scroll.
 */
export function scrollToSection(id: string, offset = 0) {
  if (typeof window === 'undefined') return;
  const instance = scrollRef.current;

  if (id === 'home') {
    if (instance?.scrollTo) instance.scrollTo(0, { duration: 1.15 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  if (instance?.scrollTo) {
    instance.scrollTo(el, { offset, duration: 1.15 });
    return;
  }
  const top = el.getBoundingClientRect().top + window.scrollY + offset - 96;
  window.scrollTo({ top, behavior: 'smooth' });
}

export function lockScroll(locked: boolean) {
  if (typeof document === 'undefined') return;
  document.body.classList.toggle('no-scroll', locked);
  const instance = scrollRef.current;
  if (locked) {
    instance?.stop?.();
    instance?.lenisInstance?.stop();
  } else {
    instance?.start?.();
    instance?.lenisInstance?.start();
  }
}

export function scrollToTop() {
  const instance = scrollRef.current;
  if (instance?.scrollTo) {
    instance.scrollTo(0, { duration: 1.3 });
    return;
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
