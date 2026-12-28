'use client';
import Image from 'next/image';
import Link from 'next/link';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { SERVICE_PHOTO, toneOf, type ServiceCategory } from '@/lib/services';
import Icon from './Icon';
import { ServiceList, ServiceMap } from './ServiceLists';

/* Equal-size category cards (3 / 2 / 1 per row; an incomplete last row is centred).
   Clicking a card opens its full service list in a full-width panel directly under that card's row,
   so the layout never breaks no matter how many services are added or how long their text is. */

export default function ServicesExplorer({ services }: { services: ServiceCategory[] }) {
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [cols, setCols] = useState(3);

  const measure = useCallback(() => {
    const el = grid.current;
    if (!el) return;
    const c = parseInt(getComputedStyle(el).getPropertyValue('--cols'), 10) || 1;
    setCols(Math.max(1, c));
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (grid.current) ro.observe(grid.current);
    return () => ro.disconnect();
  }, [measure]);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => document.getElementById('svc-panel')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'nearest' }), 80);
    return () => clearTimeout(t);
  }, [open, cols]);

  const openIdx = services.findIndex((s) => s.slug === open);
  const insertAfter = openIdx < 0 ? -1 : Math.min(services.length - 1, Math.floor(openIdx / cols) * cols + cols - 1);
  const current = openIdx >= 0 ? services[openIdx] : null;

  return (
    <div className="grid-cards svc-grid explorer" data-few={services.length <= 6 || undefined} ref={grid}>
      {services.map((s, i) => (
        <Fragment key={s.slug}>
          <article className={`card svc-card toned tone-${toneOf(s.slug)}${open === s.slug ? ' is-open' : ''}`} style={{ ['--d' as string]: `${(i % cols) * 90}ms` }}>
            {SERVICE_PHOTO[s.slug] && (
              <div className="svc-img">
                <Image src={SERVICE_PHOTO[s.slug].card.src} alt="" fill sizes="(max-width: 640px) 100vw, 620px" quality={90} style={{ objectPosition: SERVICE_PHOTO[s.slug].card.pos }} />
              </div>
            )}
            <span className="card-ic"><Icon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p className="clamp">{s.short}</p>
            <div className="svc-actions">
              <button
                type="button"
                className="tog"
                aria-expanded={open === s.slug}
                aria-controls="svc-panel"
                onClick={() => setOpen(open === s.slug ? null : s.slug)}
              >
                {open === s.slug ? 'Hide services' : 'View services'}
                <Icon name="plus" />
              </button>
              <Link href={`/services/${s.slug}`} className="more">Details <Icon name="arrow" /></Link>
            </div>
          </article>
          {i === insertAfter && current && (
            <div className="panel" id="svc-panel" role="region" aria-label={current.title}>
              <div className="panel-h">
                <div>
                  <p className="eyebrow">Complete service list</p>
                  <h3>{current.title}</h3>
                  <p>{current.short}</p>
                </div>
                <button className="x" aria-label="Close" onClick={() => setOpen(null)}><Icon name="x" /></button>
              </div>
              {current.groups ? (
                <ServiceMap groups={current.groups} tones={['blue', 'aqua', 'light']} />
              ) : (
                <ServiceList items={current.items ?? []} tones={['blue', 'aqua', 'light']} />
              )}
              <Link href={`/services/${current.slug}`} className="btn btn-blue"><span>Full details: {current.title}</span><Icon name="arrow" /></Link>
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}

