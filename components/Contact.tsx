'use client';

import { useEffect, useRef, useState } from 'react';
import { asset, contact, profile, ui } from '@/lib/content';
import { useSite } from '@/lib/site';
import { EmText } from './EmText';
import {
  IconArrowUpRight,
  IconCheck,
  IconCopy,
  IconGithub,
  IconMail,
  IconScratch,
  IconSend,
} from './Icons';

type Status = 'idle' | 'sending' | 'ok' | 'err';

export default function Contact() {
  const { t, lang } = useSite();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const [notice, setNotice] = useState('');
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('err');
      setNotice(t(contact.required));
      return;
    }

    setStatus('sending');
    setNotice('');
    try {
      const response = await fetch(asset('/api/messages'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error('failed');
      setStatus('ok');
      setNotice(t(contact.success));
      setForm({ name: '', email: '', message: '' });
      timerRef.current = window.setTimeout(() => setStatus('idle'), 6000);
    } catch {
      // Situs statis (GitHub Pages) tidak punya API, jadi pesan dikirim lewat email.
      const subject = encodeURIComponent(`Pesan dari ${form.name}`);
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus('ok');
      setNotice(t(contact.emailFallback));
      timerRef.current = window.setTimeout(() => setStatus('idle'), 10000);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact-grid">
          <div>
            <p className="label" data-reveal>
              {t(contact.label)}
            </p>
            <h2 className="h2" data-reveal data-reveal-delay="0.05">
              <EmText text={t(contact.title)} />
            </h2>
            <p className="lead" data-reveal data-reveal-delay="0.1">
              {t(contact.desc)}
            </p>

            <div className="contact-lines" data-reveal data-reveal-delay="0.15">
              <div className="contact-line">
                <a className="ico" href={`mailto:${profile.email}`} aria-label={t(contact.emailLabel)}>
                  <IconMail />
                </a>
                <a className="meta" href={`mailto:${profile.email}`}>
                  <span className="k">{t(contact.emailLabel)}</span>
                  <span className="v">{profile.email}</span>
                </a>
                <button
                  type="button"
                  className="copy-btn"
                  onClick={copyEmail}
                  aria-label={t(ui.copy)}
                >
                  {copied ? t(ui.copied) : t(ui.copy)}
                </button>
              </div>

              <a className="contact-line" href={profile.github} target="_blank" rel="noreferrer">
                <span className="ico">
                  <IconGithub />
                </span>
                <span className="meta">
                  <span className="k">GitHub</span>
                  <span className="v">github.com/{profile.handle.replace('@', '')}</span>
                </span>
                <span className="arrow">
                  <IconArrowUpRight style={{ width: 15, height: 15 }} />
                </span>
              </a>

              <a className="contact-line" href={profile.scratch} target="_blank" rel="noreferrer">
                <span className="ico">
                  <IconScratch />
                </span>
                <span className="meta">
                  <span className="k">Scratch</span>
                  <span className="v">scratch.mit.edu/users/bubupinguin</span>
                </span>
                <span className="arrow">
                  <IconArrowUpRight style={{ width: 15, height: 15 }} />
                </span>
              </a>
            </div>

            <div className="contact-note" data-reveal data-reveal-delay="0.2">
              <span className="chip chip-accent">
                <span className="dot-live" />
                {t(contact.availability)}
              </span>
              <span className="chip">{t(contact.response)}</span>
              <span className="chip">{t(profile.location)}</span>
            </div>
          </div>

          <form className="form-card" onSubmit={submit} noValidate data-reveal data-reveal-delay="0.1">
            <div className="form-head">
              <h3>{t(contact.formTitle)}</h3>
              <p>{t(contact.formDesc)}</p>
            </div>

            <div className="form-body">
              <div className="form-row">
                <div className="field">
                  <label htmlFor="guest-name">{t(contact.name)}</label>
                  <input
                    id="guest-name"
                    name="name"
                    type="text"
                    value={form.name}
                    placeholder={t(contact.namePh)}
                    onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                    maxLength={80}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="guest-email">{t(contact.email)}</label>
                  <input
                    id="guest-email"
                    name="email"
                    type="email"
                    value={form.email}
                    placeholder={t(contact.emailPh)}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                    maxLength={120}
                  />
                </div>
              </div>

              <div className="field">
                <label htmlFor="guest-message">{t(contact.message)}</label>
                <textarea
                  id="guest-message"
                  name="message"
                  value={form.message}
                  placeholder={t(contact.messagePh)}
                  onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                  maxLength={1200}
                  required
                />
              </div>

              <div className="form-foot">
                <span className="form-hint">
                  {form.message.length}/1200 ·{' '}
                  {lang === 'id' ? 'dikirim lewat email' : 'sent via email'}
                </span>
                <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                  {status === 'sending' ? t(contact.sending) : t(contact.send)}
                  {status === 'ok' ? <IconCheck /> : <IconSend />}
                </button>
              </div>

              {notice && (
                <p className={`form-msg ${status === 'ok' ? 'ok' : 'err'}`} role="status">
                  {status === 'ok' ? <IconCheck style={{ width: 14, height: 14 }} /> : null}
                  {notice}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
