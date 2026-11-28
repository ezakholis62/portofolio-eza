'use client';

import { footer, nav, profile } from '@/lib/content';
import { useSite } from '@/lib/site';
import { scrollToSection } from '@/lib/scroll';
import { IconGithub, IconMail, IconScratch } from './Icons';

export default function Footer() {
  const { t, lang } = useSite();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="brand"
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection('home');
              }}
            >
              <span className="brand-mark">R</span>
              <span>{profile.shortName}</span>
            </a>
            <p className="footer-tagline">{t(footer.tagline)}</p>
            <div className="footer-socials">
              <a className="chip" href={`mailto:${profile.email}`}>
                <IconMail style={{ width: 11, height: 11 }} />
                {t({ id: 'Email', en: 'Email' })}
              </a>
              <a className="chip" href={profile.github} target="_blank" rel="noreferrer">
                <IconGithub style={{ width: 11, height: 11 }} />
                GitHub
              </a>
              <a className="chip" href={profile.scratch} target="_blank" rel="noreferrer">
                <IconScratch style={{ width: 11, height: 11 }} />
                Scratch
              </a>
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <h4>{lang === 'id' ? 'Navigasi' : 'Navigate'}</h4>
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
            <div className="footer-col">
              <h4>{lang === 'id' ? 'Kontak' : 'Contact'}</h4>
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/{profile.handle.replace('@', '')}
              </a>
              <p>{profile.school}</p>
              <p>{t(profile.className)}</p>
            </div>
          </div>
        </div>

        <div className="footer-word" aria-hidden="true">
          {profile.shortName}
          <em>.</em>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {profile.name}
          </span>
          <span className="stack">
            {t(footer.builtWith)} <b>Next.js</b> · <b>GSAP</b> · <b>Locomotive Scroll</b> · <b>Three.js</b>
          </span>
          <span>{t(footer.madeIn)}</span>
        </div>
      </div>
    </footer>
  );
}
