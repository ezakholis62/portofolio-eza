'use client';

import { about, profile } from '@/lib/content';
import { useSite } from '@/lib/site';
import { EmText } from './EmText';

export default function About() {
  const { t } = useSite();

  return (
    <section id="about" className="section">
      <div className="container">
        <header className="section-head">
          <div className="head-text" data-reveal>
            <p className="label">{t(about.label)}</p>
            <h2 className="h2">
              <EmText text={t(about.title)} />
            </h2>
          </div>
          <p className="mono muted" data-reveal data-reveal-delay="0.08">
            {profile.classYear} · {t(profile.location)}
          </p>
        </header>

        <div className="about-grid">
          <div className="about-body" data-reveal>
            <p className="about-lead">{t(about.lead)}</p>
            {about.body.map((paragraph, index) => (
              <p key={index}>{t(paragraph)}</p>
            ))}
          </div>

          <ul className="facts" data-stagger>
            {about.facts.map((fact, index) => (
              <li key={index}>
                <span className="k">{t(fact.k)}</span>
                <span className="v">{t(fact.v)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-lower">
          <div data-reveal>
            <div className="sub-head">
              <h3>{t(about.educationTitle)}</h3>
              <span className="line" />
              <span className="mono muted">01</span>
            </div>
            <ol className="timeline">
              {about.education.map((item) => (
                <li key={item.year}>
                  <span className="year">{item.year}</span>
                  <p className="title">{item.title}</p>
                  <p className="sub">{t(item.sub)}</p>
                  <p className="note">{t(item.note)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div data-reveal data-reveal-delay="0.1">
            <div className="sub-head">
              <h3>{t(about.interestsTitle)}</h3>
              <span className="line" />
              <span className="mono muted">02</span>
            </div>
            <div className="interests" data-stagger>
              {about.interests.map((interest, index) => (
                <article className="interest" key={interest.title.id}>
                  <span className="idx">0{index + 1}</span>
                  <h4>{t(interest.title)}</h4>
                  <p>{t(interest.desc)}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
