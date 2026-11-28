'use client';

import { useEffect, useState } from 'react';
import { ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { scrollToTop } from '@/lib/scroll';
import { IconArrowUp } from './Icons';

const RADIUS = 24;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function BackToTop() {
  const { t } = useSite();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={`to-top${progress > 0.04 ? ' is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label={t(ui.backToTop)}
      title={t(ui.backToTop)}
    >
      <svg className="ring-svg" viewBox="0 0 52 52" aria-hidden="true">
        <circle
          cx="26"
          cy="26"
          r={RADIUS}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
        />
      </svg>
      <IconArrowUp className="arrow" />
    </button>
  );
}
