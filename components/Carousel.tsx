'use client';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export type Slide = { src: string; alt: string; caption?: string };

/* Auto-playing image carousel: advances every `interval` ms (default 3 s), loops,
   pauses on hover / focus / touch, swipe on touch screens, dots + arrows, keyboard friendly.
   To add more images, add entries to the `slides` array where the carousel is used. */
export default function Carousel({ slides, interval = 3000, label = 'Photo gallery' }: { slides: Slide[]; interval?: number; label?: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const x0 = useRef<number | null>(null);
  const n = slides.length;
  const go = useCallback((k: number) => setI(((k % n) + n) % n), [n]);

  useEffect(() => {
    if (paused || n < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => go(i + 1), interval);
    return () => clearTimeout(t);
  }, [i, paused, n, interval, go]);

  return (
    <div
      className={`carousel${paused ? ' paused' : ''}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => { x0.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={(e) => {
        if (x0.current !== null) {
          const dx = e.changedTouches[0].clientX - x0.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
        }
        x0.current = null;
        setPaused(false);
      }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); }}
      style={{ ['--interval' as string]: `${interval}ms` }}
    >
      <div className="car-track">
        {slides.map((s, k) => (
          <figure
            key={s.src + k}
            className={`car-slide${k === i ? ' on' : ''}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${n}`}
            aria-hidden={k !== i}
          >
            <Image src={s.src} alt={s.alt} fill sizes="(max-width: 1130px) 100vw, 1080px" quality={90} priority={k === 0} draggable={false} />
            {s.caption && <figcaption>{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
      {n > 1 && (
        <div className="car-ui">
          <button className="car-arrow" onClick={() => go(i - 1)} aria-label="Previous image"><Icon name="arrow" className="i flip" /></button>
          <div className="car-dots">
            {slides.map((_, k) => (
              <button key={k} className={k === i ? 'on' : ''} onClick={() => go(k)} aria-label={`Show image ${k + 1}`} aria-current={k === i} />
            ))}
          </div>
          <button className="car-arrow" onClick={() => go(i + 1)} aria-label="Next image"><Icon name="arrow" /></button>
        </div>
      )}
      <div className="car-bar" key={i} aria-hidden="true"><i /></div>
    </div>
  );
}
