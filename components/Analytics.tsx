'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { GA_ID } from '@/lib/site';

/* Google Analytics 4 with a consent banner.
   - Does nothing unless NEXT_PUBLIC_GA_ID is set.
   - The GA script is only loaded after the visitor clicks "Accept".
   - The choice is remembered in the visitor's browser; "Cookie settings" in the footer reopens the banner. */
const KEY = 'iws-cookie-consent';
const EVT = 'iws-cookie-settings';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void }
}

function loadGA() {
  if (!GA_ID || document.getElementById('ga-src')) return;
  const s = document.createElement('script');
  s.id = 'ga-src';
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { anonymize_ip: true });
}

function read(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}
function save(v: 'accepted' | 'declined') {
  try { localStorage.setItem(KEY, v); } catch { /* ignore */ }
}

export default function Analytics() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!GA_ID) return;
    const v = read();
    if (v === 'accepted') loadGA();
    else if (v !== 'declined') setShow(true);
    const open = () => setShow(true);
    window.addEventListener(EVT, open);
    return () => window.removeEventListener(EVT, open);
  }, []);

  if (!GA_ID || !show) return null;

  return (
    <div className="cookie-bar" role="dialog" aria-live="polite" aria-label="Cookie consent">
      <p>
        We use analytics cookies to understand how visitors use our website and improve it. They are only set if you accept.{' '}
        <Link href="/privacy-policy">Privacy Policy</Link>
      </p>
      <div className="btn-row">
        <button className="btn btn-aqua" onClick={() => { save('accepted'); loadGA(); setShow(false); }}><span>Accept</span></button>
        <button className="btn btn-glass" onClick={() => {
          save('declined');
          if (document.getElementById('ga-src')) window.location.reload(); // stop tracking that was already running
          setShow(false);
        }}><span>Decline</span></button>
      </div>
    </div>
  );
}

export function CookieSettingsLink() {
  return (
    <button type="button" className="cookie-link" onClick={() => window.dispatchEvent(new Event(EVT))}>
      Cookie settings
    </button>
  );
}
