'use client';
import { useState, type FormEvent } from 'react';
import Icon from './Icon';

type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: string };

export default function ContactForm({ services }: { services: string[] }) {
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email || '')) errs.email = 'Please enter a valid email address.';
    if (!/^[+()\d\s.-]{7,20}$/.test(data.phone || '')) errs.phone = 'Please enter a valid phone number.';
    if (!data.message?.trim() || data.message.trim().length < 10) errs.message = 'Please tell us a little about your needs (at least 10 characters).';
    if (data.consent !== 'yes') errs.consent = 'Please tick this box to agree before sending your request.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      setStatus({ kind: 'ok', msg: data.name.trim().split(' ')[0] });
      form.reset();
    } catch (err) {
      setStatus({ kind: 'error', msg: (err as Error).message });
    }
  }

  if (status.kind === 'ok') {
    return (
      <div className="form-success" role="status">
        <span className="ok-ic"><Icon name="check" /></span>
        <h2>Thank you, {status.msg}!</h2>
        <p>We&apos;ve received your request. A member of our team will contact you shortly. We&apos;ve also sent a confirmation to your email.</p>
        <button className="btn btn-glass" onClick={() => setStatus({ kind: 'idle' })}><span>Send another message</span></button>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <span className="f-err" id={`${k}-err`}>{errors[k]}</span> : null);
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `${k}-err` : undefined });

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="f-row">
        <div className="field">
          <label htmlFor="c-name">Full name *</label>
          <input id="c-name" name="name" autoComplete="name" placeholder="Your name" {...aria('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="c-email">Email *</label>
          <input id="c-email" name="email" type="email" autoComplete="email" placeholder="you@company.com" {...aria('email')} />
          {err('email')}
        </div>
      </div>
      <div className="f-row">
        <div className="field">
          <label htmlFor="c-phone">Phone number *</label>
          <input id="c-phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" {...aria('phone')} />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor="c-company">Company</label>
          <input id="c-company" name="company" autoComplete="organization" placeholder="Company name" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-service">Service of interest</label>
        <div className="select">
          <select id="c-service" name="service" defaultValue="">
            <option value="">Select a service</option>
            {services.map((s) => <option key={s} value={s}>{s}</option>)}
            <option value="Other / not sure yet">Other / not sure yet</option>
          </select>
          <Icon name="chevron" />
        </div>
      </div>
      <div className="field">
        <label htmlFor="c-msg">Message *</label>
        <textarea id="c-msg" name="message" rows={5} placeholder="Tell us about your goals, team size, languages or timeline" {...aria('message')} />
        {err('message')}
      </div>
      {/* Required consent (unticked by default) */}
      <div className="field f-check-field">
        <label className={`f-check${errors.consent ? ' bad' : ''}`} htmlFor="c-consent">
          <input id="c-consent" name="consent" type="checkbox" value="yes" onChange={(e) => e.target.checked && setErrors((x) => ({ ...x, consent: '' }))} {...aria('consent')} />
          <span>I agree that Innovative may use my details to contact me about my request, as described in the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>. *</span>
        </label>
        {err('consent')}
      </div>
      {/* Honeypot: hidden from people, catches bots */}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {status.kind === 'error' && <p className="f-alert" role="alert">{status.msg}</p>}
      <button className="btn btn-aqua btn-block" type="submit" disabled={status.kind === 'sending'}>
        <span>{status.kind === 'sending' ? 'Sending…' : 'Book Your Complimentary Consultation'}</span>
        <Icon name="arrow" />
      </button>
    </form>
  );
}
