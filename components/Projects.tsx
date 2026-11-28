'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { projects, projectsSection, ui, type Project } from '@/lib/content';
import { useSite } from '@/lib/site';
import { lockScroll } from '@/lib/scroll';
import { EmText } from './EmText';
import {
  IconArrowUpRight,
  IconClose,
  IconCode,
  IconTarget,
} from './Icons';

function Mock({ project }: { project: Project }) {
  const style = { '--mock-accent': project.accent } as React.CSSProperties;

  return (
    <div className="mock" style={style}>
      <div className="mock-bar">
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-dot" />
        <span className="mock-url">{project.mockTitle}</span>
      </div>
      <div className="mock-body">
        {project.kind === 'dashboard' && (
          <>
            <div className="mock-sidebar">
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            <div className="mock-main">
              <div className="mock-kpis">
                <div className="mock-kpi big" />
                <div className="mock-kpi" />
                <div className="mock-kpi" />
              </div>
              <div className="mock-chart">
                <i style={{ height: '42%' }} />
                <i style={{ height: '66%' }} />
                <i style={{ height: '38%' }} />
                <i style={{ height: '84%' }} />
                <i style={{ height: '58%' }} />
                <i style={{ height: '72%' }} />
                <i style={{ height: '46%' }} />
              </div>
              <div className="mock-lines">
                <i />
                <i />
                <i />
              </div>
            </div>
          </>
        )}

        {project.kind === 'landing' && (
          <div className="mock-landing">
            <div className="mock-hero">
              <i />
              <i />
            </div>
            <div className="mock-tiles">
              <i />
              <i />
              <i />
            </div>
            <div className="mock-tiles" style={{ flex: 0.6 }}>
              <i />
              <i />
              <i />
            </div>
          </div>
        )}

        {project.kind === 'app' && (
          <div className="mock-app">
            <div className="mock-timer" />
            <div className="mock-tasks">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        )}

        {project.kind === 'scratch' && (
          <div className="mock-scratch">
            <div className="mock-stage">
              <span className="sprite" />
              <span className="sprite small" />
            </div>
            <div className="mock-blocks">
              <i style={{ background: '#ffb43b' }} />
              <i style={{ background: '#8f8bff' }} />
              <i style={{ background: '#9ff0c2' }} />
              <i />
              <i />
            </div>
          </div>
        )}

        {project.kind === 'editorial' && (
          <div className="mock-editorial">
            <span className="type" />
            <span className="type accent" />
            <span className="type sm" />
            <span className="type sm" />
            <div className="row">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const { t, lang } = useSite();
  const [filter, setFilter] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const filters = useMemo(() => {
    const seen = new Map<string, string>();
    projects.forEach((project) => {
      if (!seen.has(project.tag.id)) seen.set(project.tag.id, t(project.tag));
    });
    return Array.from(seen.entries());
  }, [t]);

  const visible = useMemo(
    () => (filter ? projects.filter((project) => project.tag.id === filter) : projects),
    [filter],
  );

  const active = useMemo(() => projects.find((project) => project.id === activeId) ?? null, [activeId]);

  const close = useCallback(() => setActiveId(null), []);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      setActiveId(id);
    };
    window.addEventListener('open-project', onOpen as EventListener);
    return () => window.removeEventListener('open-project', onOpen as EventListener);
  }, []);

  useEffect(() => {
    if (!active) return;
    lockScroll(true);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.clearTimeout(timer);
      lockScroll(false);
    };
  }, [active, close]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <header className="section-head">
          <div className="head-text" data-reveal>
            <p className="label">{t(projectsSection.label)}</p>
            <h2 className="h2">
              <EmText text={t(projectsSection.title)} />
            </h2>
            <p className="lead">{t(projectsSection.desc)}</p>
          </div>

          <div className="filter-row" data-reveal data-reveal-delay="0.08">
            <button
              type="button"
              className={`filter${filter === null ? ' is-on' : ''}`}
              onClick={() => setFilter(null)}
            >
              {t(ui.all)}
            </button>
            {filters.map(([id, label]) => (
              <button
                key={id}
                type="button"
                className={`filter${filter === id ? ' is-on' : ''}`}
                onClick={() => setFilter(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </header>

        <div className="projects-grid" data-stagger>
          {visible.map((project) => (
            <article
              key={project.id}
              className="project-card"
              role="button"
              tabIndex={0}
              onClick={() => setActiveId(project.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveId(project.id);
                }
              }}
              aria-label={`${t(ui.detail)}: ${project.name}`}
            >
              <div className="mock-wrap" style={{ '--mock-accent': project.accent } as React.CSSProperties}>
                <Mock project={project} />
              </div>
              <div className="project-body">
                <div className="project-top">
                  <h3 className="project-name">{project.name}</h3>
                  <span className="project-tag">{t(project.tag)}</span>
                </div>
                <p className="project-tagline">{t(project.tagline)}</p>
                <div className="project-foot">
                  <div className="project-tech">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                    {project.tech.length > 3 && <span>+{project.tech.length - 3}</span>}
                  </div>
                  <span className="project-open">
                    {t(ui.detail)}
                    <IconArrowUpRight />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div className="modal-panel">
            <button
              type="button"
              className="modal-close"
              onClick={close}
              aria-label={t(ui.close)}
              ref={closeRef}
            >
              <IconClose />
            </button>

            <div className="modal-preview">
              <div className="modal-preview-label">
                <span>{active.embed ? t(projectsSection.labels.play) : t(ui.preview)}</span>
                <span>{active.year}</span>
              </div>

              {active.embed ? (
                <div className="embed-frame">
                  <iframe
                    src={active.embed}
                    title={`${active.name} — Scratch`}
                    loading="lazy"
                    allow="fullscreen"
                    frameBorder={0}
                    scrolling="no"
                  />
                </div>
              ) : (
                <div className="mock-wrap" style={{ '--mock-accent': active.accent } as React.CSSProperties}>
                  <Mock project={active} />
                </div>
              )}

              {active.embed && (
                <p className="embed-note">
                  {lang === 'id'
                    ? 'Game tidak muncul? Proyek Scratch harus dibagikan (Share) dulu, atau buka lewat tombol Buka Demo.'
                    : 'Game not showing? The Scratch project must be shared first, or open it with the Open Demo button.'}
                </p>
              )}

              <div className="modal-preview-actions">
                {active.demo ? (
                  <a className="btn btn-primary" href={active.demo} target="_blank" rel="noreferrer">
                    {t(ui.demo)}
                    <IconArrowUpRight />
                  </a>
                ) : (
                  <span className="chip">{t(ui.noDemo)}</span>
                )}
                {active.code ? (
                  <a className="btn btn-ghost" href={active.code} target="_blank" rel="noreferrer">
                    <IconCode />
                    {t(ui.code)}
                  </a>
                ) : (
                  <span className="chip">{t(ui.noCode)}</span>
                )}
              </div>
            </div>

            <div className="modal-content" data-lenis-prevent>
              <div>
                <h3 className="modal-title" id="project-modal-title">
                  {active.name}
                </h3>
                <div className="modal-meta" style={{ marginTop: 12 }}>
                  <span className="chip chip-accent">{t(active.tag)}</span>
                  <span className="chip">{active.year}</span>
                  {lang === 'id' ? <span className="chip">Kelas X</span> : <span className="chip">Grade X</span>}
                </div>
              </div>

              <div className="modal-block">
                <h4>
                  <IconTarget style={{ width: 11, height: 11, display: 'inline', marginRight: 6 }} />
                  {t(projectsSection.labels.goal)}
                </h4>
                <p>{t(active.goal)}</p>
              </div>

              <div className="modal-block">
                <h4>{t(projectsSection.labels.role)}</h4>
                <p>{t(active.role)}</p>
              </div>

              <div className="modal-block">
                <h4>{t(projectsSection.labels.tech)}</h4>
                <div className="chips">
                  {active.tech.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-block">
                <h4>{t(projectsSection.labels.features)}</h4>
                <ul className="modal-features">
                  {active.features.map((feature, index) => (
                    <li key={index}>{t(feature)}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
