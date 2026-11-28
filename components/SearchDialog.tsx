'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  about,
  certificates,
  contact,
  hero,
  nav,
  projects,
  projectsSection,
  skills,
  ui,
} from '@/lib/content';
import { useSite } from '@/lib/site';
import { IconSearch } from './Icons';

type Hit = {
  key: string;
  group: string;
  title: string;
  sub: string;
  badge: string;
  run: () => void;
};

type Row = { type: 'group'; label: string; key: string } | { type: 'hit'; hit: Hit; index: number; key: string };

export default function SearchDialog({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
}) {
  const { t, lang } = useSite();
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    setCursor(0);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    return () => window.clearTimeout(timer);
  }, [open]);

  const index = useMemo<Hit[]>(() => {
    const labels = {
      sections: lang === 'id' ? 'Bagian' : 'Sections',
      projects: lang === 'id' ? 'Proyek' : 'Projects',
      skills: lang === 'id' ? 'Keahlian' : 'Skills',
      certs: lang === 'id' ? 'Sertifikat' : 'Certificates',
      about: lang === 'id' ? 'Tentang' : 'About',
    };

    const sectionSub: Record<string, string> = {
      home: t(hero.headline),
      about: t(about.title),
      skills: t(skills.title),
      projects: t(projectsSection.title),
      certificates: t(certificates.title),
      contact: t(contact.title),
    };

    const items: Hit[] = nav.map((item) => ({
      key: `sec-${item.id}`,
      group: labels.sections,
      title: t(item.label),
      sub: sectionSub[item.id] ?? '',
      badge: '#',
      run: () => onNavigate(item.id),
    }));

    projects.forEach((project) => {
      items.push({
        key: `prj-${project.id}`,
        group: labels.projects,
        title: project.name,
        sub: t(project.tagline),
        badge: 'P',
        run: () => {
          onNavigate('projects');
          window.setTimeout(() => {
            window.dispatchEvent(new CustomEvent('open-project', { detail: project.id }));
          }, 620);
        },
      });
    });

    skills.hard.forEach((skill) => {
      items.push({
        key: `hard-${skill.name}`,
        group: labels.skills,
        title: skill.name,
        sub: `${skill.value}% · ${t(skill.note)}`,
        badge: 'K',
        run: () => onNavigate('skills'),
      });
    });

    skills.soft.forEach((skill) => {
      items.push({
        key: `soft-${skill.name.id}`,
        group: labels.skills,
        title: t(skill.name),
        sub: `${skill.value}%`,
        badge: 'K',
        run: () => onNavigate('skills'),
      });
    });

    certificates.items.forEach((cert) => {
      items.push({
        key: `crt-${cert.title.id}`,
        group: labels.certs,
        title: t(cert.title),
        sub: `${cert.issuer} · ${cert.year}`,
        badge: 'C',
        run: () => onNavigate('certificates'),
      });
    });

    about.interests.forEach((interest) => {
      items.push({
        key: `int-${interest.title.id}`,
        group: labels.about,
        title: t(interest.title),
        sub: t(interest.desc),
        badge: 'i',
        run: () => onNavigate('about'),
      });
    });

    return items;
  }, [lang, t, onNavigate]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index;
    return index.filter((hit) =>
      `${hit.title} ${hit.sub} ${hit.group}`.toLowerCase().includes(q),
    );
  }, [index, query]);

  const rows = useMemo<Row[]>(() => {
    const out: Row[] = [];
    let lastGroup = '';
    results.forEach((hit, position) => {
      if (hit.group !== lastGroup) {
        out.push({ type: 'group', label: hit.group, key: `g-${hit.group}` });
        lastGroup = hit.group;
      }
      out.push({ type: 'hit', hit, index: position, key: hit.key });
    });
    return out;
  }, [results]);

  useEffect(() => {
    const el = listRef.current?.querySelector('[data-active="true"]');
    el?.scrollIntoView({ block: 'nearest' });
  }, [cursor, results]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setCursor((prev) => (results.length ? (prev + 1) % results.length : 0));
      }
      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setCursor((prev) => (results.length ? (prev - 1 + results.length) % results.length : 0));
      }
      if (event.key === 'Enter') {
        const hit = results[cursor];
        if (hit) {
          event.preventDefault();
          onClose();
          window.setTimeout(() => hit.run(), 80);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, results, cursor, onClose]);

  if (!open) return null;

  return (
    <div
      className="search-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t(ui.searchLabel)}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-panel">
        <div className="search-input-row">
          <IconSearch />
          <input
            ref={inputRef}
            className="search-input"
            type="search"
            value={query}
            placeholder={t(ui.searchPlaceholder)}
            onChange={(event) => {
              setQuery(event.target.value);
              setCursor(0);
            }}
            aria-label={t(ui.searchLabel)}
          />
          <button type="button" className="search-esc" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="search-results" ref={listRef} data-lenis-prevent>
          {results.length === 0 && <p className="search-empty">{t(ui.searchEmpty)}</p>}

          {rows.map((row) =>
            row.type === 'group' ? (
              <p className="search-group-label" key={row.key}>
                {row.label}
              </p>
            ) : (
              <button
                key={row.key}
                type="button"
                className={`search-item${row.index === cursor ? ' is-active' : ''}`}
                data-active={row.index === cursor}
                onMouseEnter={() => setCursor(row.index)}
                onClick={() => {
                  onClose();
                  window.setTimeout(() => row.hit.run(), 80);
                }}
              >
                <span className="si-icon">{row.hit.badge}</span>
                <span className="si-body">
                  <span className="si-title">{row.hit.title}</span>
                  <span className="si-sub">{row.hit.sub}</span>
                </span>
                <span className="si-enter">↵</span>
              </button>
            ),
          )}
        </div>

        <div className="search-footer">
          <span>{t(ui.searchHint)}</span>
          <span>
            <b>{results.length}</b> {lang === 'id' ? 'hasil' : 'results'}
          </span>
        </div>
      </div>
    </div>
  );
}
