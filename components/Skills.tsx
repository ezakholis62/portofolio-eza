'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills, ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { EmText } from './EmText';

export default function Skills() {
  const { t } = useSite();
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.bar-fill').forEach((el) => {
        const value = Number(el.dataset.value || 0);
        if (reduceMotion) {
          el.style.width = `${value}%`;
          return;
        }
        gsap.fromTo(
          el,
          { width: '0%' },
          {
            width: `${value}%`,
            duration: 1.25,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>('.ring').forEach((el) => {
        const value = Number(el.dataset.value || 0);
        if (reduceMotion) {
          el.style.setProperty('--p', String(value));
          return;
        }
        const proxy = { v: 0 };
        gsap.to(proxy, {
          v: value,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 94%', once: true },
          onUpdate: () => el.style.setProperty('--p', proxy.v.toFixed(1)),
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" className="section" ref={rootRef}>
      <div className="container">
        <header className="section-head">
          <div className="head-text" data-reveal>
            <p className="label">{t(skills.label)}</p>
            <h2 className="h2">
              <EmText text={t(skills.title)} />
            </h2>
            <p className="lead">{t(skills.desc)}</p>
          </div>
          <p className="mono muted" data-reveal data-reveal-delay="0.08">
            01 — {t(ui.hardSkills)} / 02 — {t(ui.softSkills)}
          </p>
        </header>

        <div className="skills-grid">
          <div>
            <div className="sub-head">
              <h3>{t(ui.hardSkills)}</h3>
              <span className="line" />
            </div>
            <div className="bars">
              {skills.hard.map((skill) => (
                <div className="bar-row" key={skill.name}>
                  <div className="bar-top">
                    <div>
                      <span className="bar-name">{skill.name}</span>
                      <span className="bar-note">{t(skill.note)}</span>
                    </div>
                    <span className="bar-pct">{skill.value}%</span>
                  </div>
                  <div className="bar-track">
                    <span className="bar-fill" data-value={skill.value} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="sub-head">
              <h3>{t(ui.softSkills)}</h3>
              <span className="line" />
            </div>
            <div className="soft-list">
              {skills.soft.map((skill) => (
                <div className="soft-item" key={skill.name.id}>
                  <span className="ring" data-value={skill.value} aria-hidden="true">
                    <b>{skill.value}</b>
                  </span>
                  <span className="name">{t(skill.name)}</span>
                </div>
              ))}
            </div>

            <div className="tools">
              <h4>Tools</h4>
              <div className="chips">
                {skills.tools.map((tool) => (
                  <span className="chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
