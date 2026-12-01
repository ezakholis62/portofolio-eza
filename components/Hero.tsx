'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { contact, hero, profile, ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { scrollToSection } from '@/lib/scroll';
import ThreeHero from './ThreeHero';
import { IconArrowRight, IconArrowUpRight, IconGithub, IconMail, IconScratch } from './Icons';

function MarqueeGroup() {
  return (
    <div className="marquee-group" aria-hidden="true">
      {hero.marquee.map((item, index) => (
        <span key={`${item}-${index}`}>{item}</span>
      ))}
    </div>
  );
}

export default function Hero() {
  const { t, lang } = useSite();
  const [photoOk, setPhotoOk] = useState(false);
  const rootRef = useRef<HTMLElement>(null);

  // probe the photo so a missing public/profile.jpg falls back gracefully
  // (the SSR <img> error fires before hydration, so onError alone is not enough)
  useEffect(() => {
    const probe = new window.Image();
    probe.onload = () => setPhotoOk(true);
    probe.onerror = () => setPhotoOk(false);
    probe.src = profile.photo;
    return () => {
      probe.onload = null;
      probe.onerror = null;
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.set('.hero-intro', { opacity: 1 });
      gsap.from('.hero-intro', {
        y: 34,
        opacity: 0,
        duration: 1.05,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.15,
      });
      gsap.from('.hero-photo-wrap', {
        y: 46,
        opacity: 0,
        scale: 0.97,
        duration: 1.2,
        ease: 'power3.out',
        delay: 0.3,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" className="hero" ref={rootRef}>
      <div className="hero-glow" aria-hidden="true" />
      <ThreeHero />

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-intro">
            <span className="dot-live" />
            {t(hero.eyebrow)}
          </p>

          <h1 className="hero-title hero-intro">
            <span className="hero-greet">{t(hero.greeting)}</span>
            <span className="hero-name">
              {profile.shortName}
              <em>.</em>
            </span>
          </h1>

          <p className="hero-headline hero-intro">{t(hero.headline)}</p>
          <p className="hero-opening hero-intro">{t(hero.opening)}</p>
          <p className="hero-hook hero-intro">{t(hero.hook)}</p>

          <div className="hero-actions hero-intro">
            <a className="btn btn-primary" href="#contact" onClick={(event) => {
              event.preventDefault();
              scrollToSection('contact');
            }}>
              {t(hero.ctaPrimary)}
              <IconArrowUpRight />
            </a>
            <a className="btn btn-ghost" href="#projects" onClick={(event) => {
              event.preventDefault();
              scrollToSection('projects');
            }}>
              {t(hero.ctaSecondary)}
              <IconArrowRight />
            </a>
          </div>

          <div className="hero-socials hero-intro">
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <IconMail style={{ width: 13, height: 13 }} />
              {profile.email}
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <IconGithub style={{ width: 13, height: 13 }} />
              GitHub
            </a>
            <a href={profile.scratch} target="_blank" rel="noreferrer" aria-label="Scratch">
              <IconScratch style={{ width: 13, height: 13 }} />
              Scratch
            </a>
          </div>
        </div>

        <div className="hero-photo-wrap">
          <figure className="photo-card" style={{ margin: 0 }}>
            <span className="photo-badge tl">
              <span className="dot-live" />
              {t(contact.availability)}
            </span>

            {photoOk ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={profile.photo}
                alt={`Foto profil ${profile.name}`}
                width={840}
                height={1050}
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="photo-fallback" role="img" aria-label={`Inisial ${profile.name}`}>
                <span className="photo-monogram">{profile.initials}</span>
              </div>
            )}

            <figcaption className="photo-card-caption">
              <div>
                <strong>{profile.name}</strong>
                <span>{t(profile.className)}</span>
              </div>
              <span className="photo-badge br" style={{ position: 'static', boxShadow: 'none', background: 'transparent', border: 0, padding: 0 }}>
                {profile.school}
              </span>
            </figcaption>
          </figure>

          <div className="hero-stats">
            {hero.stats.map((stat) => (
              <div className="hero-stat" key={stat.label.id}>
                <b>{stat.value}</b>
                <span>{t(stat.label)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          <MarqueeGroup />
          <MarqueeGroup />
        </div>
      </div>
    </section>
  );
}
