'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollRef } from '@/lib/scroll';

export default function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let instance: any = null;
    let disposed = false;

    if (!reduceMotion) {
      import('locomotive-scroll')
        .then((mod) => {
          if (disposed) return;
          const LocomotiveScroll = mod.default;
          instance = new LocomotiveScroll({
            autoStart: true,
            lenisOptions: {
              lerp: 0.09,
              wheelMultiplier: 1,
              smoothWheel: true,
              syncTouch: false,
            },
          });
          scrollRef.current = instance;
          instance.lenisInstance?.on('scroll', ScrollTrigger.update);
          ScrollTrigger.refresh();
        })
        .catch(() => {
          /* smooth scroll is a progressive enhancement */
        });
    }

    const ctx = gsap.context(() => {
      if (reduceMotion) return;

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        const delay = parseFloat(el.dataset.revealDelay || '0');
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 1.05,
          delay,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-stagger]').forEach((group) => {
        gsap.from(Array.from(group.children), {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.075,
          ease: 'power2.out',
          scrollTrigger: { trigger: group, start: 'top 88%', once: true },
        });
      });

      gsap.to('.scroll-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.4 },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const timeout = window.setTimeout(refresh, 1200);

    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      window.removeEventListener('load', refresh);
      ctx.revert();
      try {
        instance?.destroy?.();
      } catch {
        /* ignore */
      }
      if (scrollRef.current === instance) scrollRef.current = null;
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}
