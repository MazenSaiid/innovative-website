'use client';
import { useState, type FormEvent, type ChangeEvent } from 'react';
import Icon from './Icon';

const MAX_MB = 5;
const OK_EXT = ['pdf', 'doc', 'docx'];

export default function ApplyForm() {
  const [status, setStatus] = useState<{ kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: string }>({ kind: 'idle' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [fileName, setFileName] = useState('');

  function checkFile(f?: File | null) {
    if (!f || !f.size) return 'Please attach your CV.';
    const ext = f.name.split('.').pop()?.toLowerCase() || '';
    if (!OK_EXT.includes(ext)) return 'Your CV must be a PDF, DOC or DOCX file.';
    if (f.size > MAX_MB * 1024 * 1024) return `Your CV must be smaller than ${MAX_MB} MB.`;
    return '';
  }

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    setFileName(f?.name || '');
    setErrors((x) => ({ ...x, cv: f ? checkFile(f) : '' }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) || '').trim();
    const errs: Record<string, string> = {};
    if (!get('name')) errs.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(get('email'))) errs.email = 'Please enter a valid email address.';
    if (!/^[+()\d\s.-]{7,20}$/.test(get('phone'))) errs.phone = 'Please enter a valid phone number.';
    const ferr = checkFile(fd.get('cv') as File | null);
    if (ferr) errs.cv = ferr;
    if (get('consent') !== 'yes') errs.consent = 'Please tick this box to agree before sending your application.';
    setErrors(errs);
    if (Object.keys(errs).filter((k) => errs[k]).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch('/api/apply', { method: 'POST', body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong. Please try again.');
      setStatus({ kind: 'ok', msg: get('name').split(' ')[0] });
      form.reset();
      setFileName('');
    } catch (err) {
      setStatus({ kind: 'error', msg: (err as Error).message });
    }
  }

  if (status.kind === 'ok') {
    return (
      <div className="form-success" role="status">
        <span className="ok-ic"><Icon name="check" /></span>
        <h2>Thank you, {status.msg}!</h2>
        <p>Your application has been received. Our HR team will review your CV and get back to you. We&apos;ve also sent a confirmation to your email.</p>
      </div>
    );
  }

  const err = (k: string) => (errors[k] ? <span className="f-err" id={`a-${k}-err`}>{errors[k]}</span> : null);
  const aria = (k: string) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `a-${k}-err` : undefined });

  return (
    <form className="form" onSubmit={onSubmit} noValidate encType="multipart/form-data">
      <div className="f-row">
        <div className="field">
          <label htmlFor="a-name">Full name *</label>
          <input id="a-name" name="name" autoComplete="name" placeholder="Your full name" {...aria('name')} />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="a-email">Email *</label>
          <input id="a-email" name="email" type="email" autoComplete="email" placeholder="you@email.com" {...aria('email')} />
          {err('email')}
        </div>
      </div>
      <div className="field">
        <label htmlFor="a-phone">Phone number *</label>
        <input id="a-phone" name="phone" type="tel" autoComplete="tel" placeholder="+20 100 000 0000" {...aria('phone')} />
        {err('phone')}
      </div>
      <div className="field">
        <span className="label">CV / Resume * <small>(PDF, DOC or DOCX, max {MAX_MB} MB)</small></span>
        <label className={`file-drop${errors.cv ? ' bad' : ''}${fileName ? ' has' : ''}`} htmlFor="a-cv">
          <Icon name="upload" />
          <span>{fileName || 'Click to upload your CV'}</span>
          <input id="a-cv" name="cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={onFile} {...aria('cv')} />
        </label>
        {err('cv')}
      </div>
      {/* Required consent (unticked by default) */}
      <div className="field f-check-field">
        <label className={`f-check${errors.consent ? ' bad' : ''}`} htmlFor="a-consent">
          <input id="a-consent" name="consent" type="checkbox" value="yes" onChange={(e) => e.target.checked && setErrors((x) => ({ ...x, consent: '' }))} {...aria('consent')} />
          <span>I agree that Innovative may use my CV and details to assess my application, as described in the <a href="/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a>. *</span>
        </label>
        {err('consent')}
      </div>
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      {status.kind === 'error' && <p className="f-alert" role="alert">{status.msg}</p>}
      <button className="btn btn-aqua btn-block" type="submit" disabled={status.kind === 'sending'}>
        <span>{status.kind === 'sending' ? 'Sending…' : 'Submit application'}</span>
        <Icon name="arrow" />
      </button>
    </form>
  );
}
