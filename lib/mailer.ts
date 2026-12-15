import 'server-only';
import nodemailer from 'nodemailer';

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

export async function sendMail(opts: nodemailer.SendMailOptions) {
  return getTransporter().sendMail({ from: MAIL.from, ...opts });
}

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

/* Branded HTML email layout (inline styles for email clients). */
export function layout(title: string, body: string) {
  return `<!doctype html><html><body style="margin:0;background:#eef3fb;font-family:Segoe UI,Arial,sans-serif;color:#001c44">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#eef3fb;padding:28px 12px"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden">
    <tr><td style="background:#001c44;background-image:linear-gradient(120deg,#001c44,#0a6afb);padding:26px 32px;color:#ffffff">
      <div style="font-size:22px;font-weight:700;letter-spacing:.3px">Innovative Work Solutions</div>
      <div style="font-size:12px;color:#19fae1;margin-top:4px">Passionate service · Flexible solutions · Lasting partnerships</div>
    </td></tr>
    <tr><td style="padding:30px 32px 10px"><h1 style="margin:0 0 14px;font-size:22px;color:#001c44">${title}</h1>${body}</td></tr>
    <tr><td style="padding:18px 32px 28px;font-size:12px;color:#56657e;border-top:1px solid #dfe6f1">Innovative Work Solutions · Cairo, Egypt · USA · India</td></tr>
  </table></td></tr></table></body></html>`;
}

export function rows(data: [string, string][]) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;border-collapse:collapse;font-size:14px">${data
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:9px 12px;background:#f3f6fb;border-bottom:1px solid #dfe6f1;font-weight:700;width:150px;vertical-align:top">${esc(k)}</td><td style="padding:9px 12px;border-bottom:1px solid #dfe6f1;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join('')}</table>`;
}
