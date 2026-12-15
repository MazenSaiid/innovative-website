import 'server-only';

/* Simple per-IP rate limiting + input helpers for the form endpoints.
   Note: in-memory, so limits are per server instance (fine for a marketing site;
   use a shared store such as Upstash Redis if stricter limits are needed). */
const hits = new Map<string, number[]>();

export function rateLimited(ip: string, max = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}

export function clientIp(req: Request) {
  return (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || req.headers.get('x-real-ip') || 'unknown';
}

export const clean = (v: unknown, max = 2000) => String(v ?? '').replace(/\u0000/g, '').trim().slice(0, max);
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && v.length <= 254;
export const isPhone = (v: string) => /^[+()\d\s.-]{7,20}$/.test(v);
export const oneLine = (v: string) => v.replace(/[\r\n]+/g, ' ');
