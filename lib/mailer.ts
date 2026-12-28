import 'server-only';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { SITE, CONTACT, SOCIAL, LEGAL, WHATSAPP_DISPLAY } from '@/lib/site';

/* Email sending via SMTP. All settings come from environment variables (see .env.example). */

export const MAIL = {
  from: process.env.MAIL_FROM || 'Innovative Work Solutions <no-reply@innovative-bpo.com>',
  marketing: process.env.MARKETING_EMAIL || '',
  hr: process.env.HR_EMAIL || '',
};

export function mailConfigured(to: 'marketing' | 'hr') {
  return Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && MAIL[to]);
}

let transporter: nodemailer.Transporter | null = null;
function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || 'false') === 'true',
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

/* The logo travels inside every email (as an embedded image), so it shows even before the new site is live. */
const LOGO_CID = 'logo@innovative';
const LOGO = { filename: 'innovative-logo.png', path: path.join(process.cwd(), 'public/images/logo-horizontal-white.png'), cid: LOGO_CID };

export async function sendMail(opts: nodemailer.SendMailOptions) {
  return getTransporter().sendMail({ from: MAIL.from, ...opts, attachments: [LOGO, ...(opts.attachments || [])] });
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/* ---------- Brand colours & building blocks (inline styles, table layout: works in Gmail, Outlook and Apple Mail) ---------- */
const C = { navy: '#001c44', blue: '#0a6afb', aqua: '#19fae1', sky: '#12baeb', text: '#22324d', muted: '#56657e', line: '#dfe6f1', soft: '#f3f6fb', page: '#eef3fb' };
const FONT = "'Readex Pro','Segoe UI',Arial,Helvetica,sans-serif";

export const url = (p = '') => `${SITE.url}${p}`;

/* Date and time in Cairo, e.g. "22 Dec 2026, 14:05" */
export const cairoTime = () =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Cairo', dateStyle: 'medium', timeStyle: 'short' }).format(new Date()) + ' (Cairo time)';

export const p = (html: string) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:${C.text}">${html}</p>`;

export function button(label: string, href: string, kind: 'primary' | 'secondary' = 'primary') {
  const bg = kind === 'primary' ? C.blue : '#ffffff';
  const fg = kind === 'primary' ? '#ffffff' : C.navy;
  const border = kind === 'primary' ? C.blue : C.line;
  return `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 10px 0;padding:12px 22px;border-radius:999px;background:${bg};border:1px solid ${border};color:${fg};font-family:${FONT};font-size:14px;font-weight:600;text-decoration:none">${esc(label)}</a>`;
}

/* A labelled box, e.g. "Request details" */
export function panel(title: string, inner: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 22px;border:1px solid ${C.line};border-radius:14px;border-collapse:separate;overflow:hidden">
    <tr><td style="padding:12px 18px;background:${C.soft};border-bottom:1px solid ${C.line};font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:${C.blue}">${esc(title)}</td></tr>
    <tr><td style="padding:4px 18px 8px">${inner}</td></tr></table>`;
}

/* Label / value list. Values are escaped; links are added for email and phone. */
export function rows(data: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;font-size:14px">${data
    .filter(([, v]) => v)
    .map(([k, v], i, all) => {
      let val = esc(v);
      if (k === 'Email') val = `<a href="mailto:${esc(v)}" style="color:${C.blue};text-decoration:none">${val}</a>`;
      if (k === 'Phone') val = `<a href="tel:${esc(v.replace(/[^\d+]/g, ''))}" style="color:${C.blue};text-decoration:none">${val}</a>`;
      const border = i < all.length - 1 ? `border-bottom:1px solid ${C.line};` : '';
      return `<tr><td style="padding:11px 12px 11px 0;${border}width:120px;vertical-align:top;color:${C.muted};font-weight:600">${esc(k)}</td><td style="padding:11px 0;${border}color:${C.navy};white-space:pre-wrap;line-height:1.55">${val}</td></tr>`;
    })
    .join('')}</table>`;
}

/* Numbered "what happens next" steps */
export function steps(items: [string, string][]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 20px">${items
    .map(
      ([t, d], i) => `<tr><td width="44" valign="top" style="padding:0 0 14px"><div style="width:32px;height:32px;line-height:32px;border-radius:50%;background:${C.navy};color:${C.aqua};text-align:center;font-weight:700;font-size:14px">${i + 1}</div></td>
        <td valign="top" style="padding:4px 0 14px"><div style="font-size:15px;font-weight:700;color:${C.navy}">${esc(t)}</div><div style="font-size:14px;line-height:1.55;color:${C.muted};margin-top:2px">${esc(d)}</div></td></tr>`,
    )
    .join('')}</table>`;
}

/* Small coloured label above the title */
const chip = (label: string, team: boolean) =>
  `<span style="display:inline-block;padding:6px 14px;border-radius:999px;background:${team ? '#fff4d6' : '#e3fdf9'};color:${team ? '#8a5a00' : '#00695f'};font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase">${esc(label)}</span>`;

function contactBlock() {
  const mapLink = CONTACT.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`;
  const line = (icon: string, html: string) =>
    `<tr><td width="28" valign="top" style="padding:5px 0;font-size:15px">${icon}</td><td style="padding:5px 0;font-size:13px;line-height:1.5;color:#c9d6ea">${html}</td></tr>`;
  const link = (href: string, text: string) => `<a href="${esc(href)}" style="color:#ffffff;text-decoration:none">${esc(text)}</a>`;
  const socials = (
    [
      ['LinkedIn', SOCIAL.linkedin],
      ['Instagram', SOCIAL.instagram],
      ['Facebook', SOCIAL.facebook],
      ['WhatsApp', SOCIAL.whatsapp],
    ] as const
  )
    .filter(([, h]) => h)
    .map(
      ([n, h]) =>
        `<a href="${esc(h)}" style="display:inline-block;margin:0 6px 8px 0;padding:7px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.28);color:#ffffff;font-size:12px;font-weight:600;text-decoration:none">${n}</a>`,
    )
    .join('');
  return `<tr><td style="background:${C.navy};padding:28px 36px 24px;font-family:${FONT}">
    <div style="font-size:15px;font-weight:700;color:#ffffff;margin-bottom:10px">Innovative Work Solutions</div>
    <table role="presentation" cellpadding="0" cellspacing="0">
      ${line('📍', link(mapLink, CONTACT.address))}
      ${SOCIAL.whatsapp ? line('💬', link(SOCIAL.whatsapp, `WhatsApp: ${WHATSAPP_DISPLAY}`)) : ''}
      ${line('✉️', link(`mailto:${CONTACT.email}`, CONTACT.email))}
      ${line('🌐', link(url(), SITE.url.replace(/^https?:\/\//, '')))}
    </table>
    ${socials ? `<div style="margin-top:14px">${socials}</div>` : ''}
  </td></tr>`;
}

/* Branded email layout.
   audience 'client' = confirmation to the visitor; 'team' = internal notification (marketing / HR). */
export function layout(o: { preheader: string; chip: string; title: string; body: string; audience: 'client' | 'team' }) {
  const team = o.audience === 'team';
  const foot = team
    ? `Sent automatically by the ${esc(SITE.name)} website · ${esc(cairoTime())}`
    : `You are receiving this email because you submitted a form on our website. Read our <a href="${url('/privacy-policy')}" style="color:${C.blue};text-decoration:none">Privacy Policy</a>.`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(o.title)}</title></head>
<body style="margin:0;padding:0;background:${C.page};font-family:${FONT};color:${C.text}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.page};padding:28px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:18px;overflow:hidden;box-shadow:0 10px 30px rgba(0,28,68,.08)">
  <tr><td bgcolor="${C.navy}" style="background:${C.navy};background-image:linear-gradient(120deg,${C.navy} 0%,#003a8c 60%,${C.blue} 100%);padding:30px 36px 26px">
    <a href="${url()}" style="text-decoration:none"><img src="cid:${LOGO_CID}" width="190" alt="Innovative Work Solutions" style="display:block;width:190px;max-width:60%;height:auto;border:0"></a>
    <div style="font-size:12px;color:${C.aqua};margin-top:12px;letter-spacing:.04em">Passionate service · Flexible solutions · Lasting partnerships</div>
  </td></tr>
  <tr><td style="height:4px;line-height:4px;font-size:0;background:${C.aqua};background-image:linear-gradient(90deg,${C.aqua},${C.sky},${C.blue})">&nbsp;</td></tr>
  <tr><td style="padding:32px 36px 12px">
    ${chip(o.chip, team)}
    <h1 style="margin:14px 0 16px;font-size:24px;line-height:1.3;color:${C.navy};font-family:${FONT}">${o.title}</h1>
    ${o.body}
  </td></tr>
  ${contactBlock()}
  <tr><td style="padding:16px 36px 20px;background:#00163a;font-size:11px;line-height:1.6;color:#8ea3c4;font-family:${FONT}">${foot}<br>© ${new Date().getFullYear()} ${esc(SITE.name)}. All rights reserved.</td></tr>
</table></td></tr></table></body></html>`;
}

/* Plain-text footer for the text version of emails */
export const textFooter = `\n\n--\n${SITE.name}\n${CONTACT.address}${WHATSAPP_DISPLAY ? `\nWhatsApp: ${WHATSAPP_DISPLAY}` : ''}\nEmail: ${CONTACT.email}\nWebsite: ${SITE.url}`;

/* How long we keep CVs (from the Privacy Policy) */
export const CV_RETENTION = LEGAL.retentionApplications;
