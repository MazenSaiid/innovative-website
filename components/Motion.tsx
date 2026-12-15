'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from 'react';

/* Adds the "in" class when the element scrolls into view (CSS handles the animation).
   Content is always rendered in the HTML, so search engines see everything. */
export function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  effect = 'up',
  delay = 0,
  style,
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  effect?: 'up' | 'left' | 'right' | 'zoom' | 'fade';
  delay?: number;
  style?: CSSProperties;
  [k: string]: unknown;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { el.classList.add('in'); io.disconnect(); } }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`rv rv-${effect} ${className}`} style={{ ...style, ['--d' as string]: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/* Number that counts up when visible. The final value is rendered on the server for SEO. */
export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const io = new IntersectionObserver((es) => {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1500, 1);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <span ref={ref} className="counter">
      {n}
      {suffix && <span className="suf">{suffix}</span>}
    </span>
  );
}

/* Adds a moving light that follows the pointer on cards (CSS variables --mx/--my). */
export function Spotlight({ children, className = '', as = 'div', href, ...rest }: { children: ReactNode; className?: string; as?: 'div' | 'article'; href?: string; [k: string]: unknown }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = (href ? Link : as) as any;
  return (
    <Tag
      {...(href ? { href } : {})}
      className={`spot ${className}`}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
