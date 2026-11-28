'use client';

import { useEffect, useState } from 'react';
import { certificates, ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { lockScroll } from '@/lib/scroll';
import { EmText } from './EmText';
import { IconArrowUpRight, IconClose, IconZoomIn } from './Icons';

export default function Certificates() {
  const { t } = useSite();
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!preview) return;
    lockScroll(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lockScroll(false);
    };
  }, [preview]);

  const single = certificates.items.length === 1;

  return (
    <section id="certificates" className="section">
      <div className="container">
        <header className="section-head">
          <div className="head-text" data-reveal>
            <p className="label">{t(certificates.label)}</p>
            <h2 className="h2">
              <EmText text={t(certificates.title)} />
            </h2>
            <p className="lead">{t(certificates.desc)}</p>
          </div>
          <p className="mono muted" data-reveal data-reveal-delay="0.08">
            {certificates.items.length} {t({ id: 'dokumen', en: 'document' })}
          </p>
        </header>

        <div className={`certs-grid${single ? ' is-single' : ''}`} data-stagger>
          {certificates.items.map((cert) => (
            <article className="cert-card" key={cert.title.id}>
              {cert.image && (
                <button
                  type="button"
                  className="cert-figure"
                  onClick={() => setPreview(cert.image as string)}
                  aria-label={`${t(ui.openImage)}: ${t(cert.title)}`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cert.image} alt={t(cert.title)} loading="lazy" />
                  <span className="cert-zoom">
                    <IconZoomIn />
                  </span>
                </button>
              )}

              <div className="cert-content">
                <div className="cert-top">
                  <span className="cert-year">{cert.year}</span>
                  <span className="chip">{t(cert.tag)}</span>
                </div>
                <h3 className="cert-title">{t(cert.title)}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <p className="cert-note">{t(cert.note)}</p>
                <div className="cert-foot">
                  <span className="mono muted" style={{ fontSize: 9.5 }}>
                    {t({ id: 'Bukti belajar', en: 'Learning proof' })}
                  </span>
                  {cert.link ? (
                    <a className="cert-link" href={cert.link} target="_blank" rel="noreferrer">
                      {t({ id: 'Lihat', en: 'View' })}
                      <IconArrowUpRight />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="cert-link"
                      onClick={() => cert.image && setPreview(cert.image)}
                    >
                      {t({ id: 'Lihat gambar', en: 'View image' })}
                      <IconZoomIn />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(ui.openImage)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setPreview(null);
          }}
        >
          <button type="button" className="lightbox-close" onClick={() => setPreview(null)} aria-label={t(ui.close)}>
            <IconClose />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt={t(certificates.items[0].title)} />
        </div>
      )}
    </section>
  );
}
