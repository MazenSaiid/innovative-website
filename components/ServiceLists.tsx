'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ServiceGroup, ServiceItem, Tone } from '@/lib/services';

/* Flat service lists (name + description): equal cards; the number per row is picked so rows are as full
   as possible (6 -> 3 + 3, 7 -> 4 + 3, 8 -> 4 + 4). An incomplete last row is centred. */
/* Cards use the brand palette in turn (tones), like the Our Values cards. */
export function ServiceList({ items, level = 4, tones }: { items: ServiceItem[]; level?: 3 | 4; tones: Tone[] }) {
  const H = `h${level}` as 'h3' | 'h4';
  const cols = items.length % 4 === 0 || items.length % 4 === 3 ? 4 : 3;
  return (
    <ul className="svc-list" style={{ ['--c' as string]: Math.min(cols, items.length) }}>
      {items.map((it, k) => (
        <li key={it.name} className={`toned tone-${tones[k % tones.length]}`} style={{ ['--d' as string]: `${k * 50}ms` }}>
          <H>{it.name}</H>
          {it.desc && <span>{it.desc}</span>}
        </li>
      ))}
    </ul>
  );
}

/* Nested service groups: compact cards (services as chips) spread over 3 / 2 / 1 columns.
   Cards are split across the columns so their heights are as even as possible (reading order kept inside each column) and
   the last card in each column stretches, so all columns end on the same line whatever the list lengths are. */
type MapCard = { title: string; text?: string; items?: string[] };
const clean = (t: string) => t.replace(/^([A-Z]|\d+)\.\s*/, '');
function flatten(groups: ServiceGroup[]): MapCard[] {
  return groups.flatMap((g) =>
    g.sub
      ? [...(g.items || g.text ? [{ title: clean(g.title), text: g.text, items: g.items }] : []), ...flatten(g.sub)]
      : [{ title: clean(g.title), text: g.text, items: g.items }],
  );
}
const estimate = (c: MapCard) => 70 + (c.text ? Math.ceil(c.text.length / 42) * 22 : 0) + Math.ceil((c.items?.length ?? 0) / 2) * 36;

function arrange(heights: number[], cols: number) {
  // Find the split where the tallest column is as short as possible (exact search for normal list sizes,
  // largest-first for very long lists), then keep the original reading order inside each column.
  const n = heights.length;
  let best: number[] = [];
  let bestMax = Infinity;
  const pick = new Array(n).fill(0);
  const sum = new Array(cols).fill(0);
  const order = heights.map((_, i) => i).sort((a, b) => heights[b] - heights[a]);
  let steps = 0;
  const search = (k: number) => {
    if (++steps > 200000) return;
    const max = Math.max(...sum);
    if (max >= bestMax) return;
    if (k === n) { bestMax = max; best = [...pick]; return; }
    const i = order[k];
    const seen = new Set<number>();
    for (let c = 0; c < cols; c++) {
      if (seen.has(sum[c])) continue; // columns of equal height are interchangeable
      seen.add(sum[c]);
      sum[c] += heights[i]; pick[i] = c;
      search(k + 1);
      sum[c] -= heights[i];
    }
  };
  search(0);
  const out: number[][] = Array.from({ length: cols }, () => []);
  best.forEach((c, i) => out[c].push(i));
  return out.filter((c) => c.length).sort((a, b) => a[0] - b[0]);
}

export function ServiceMap({ groups, level = 4, tones }: { groups: ServiceGroup[]; level?: 3 | 4; tones: Tone[] }) {
  const H = `h${level}` as 'h3' | 'h4';
  const cards = flatten(groups);
  const box = useRef<HTMLDivElement>(null);
  const [cols, setCols] = useState(3);
  const [heights, setHeights] = useState<number[]>(() => cards.map(estimate));

  const measure = useCallback(() => {
    const el = box.current;
    if (!el) return;
    const w = el.clientWidth;
    setCols(w >= 860 ? 3 : w >= 540 ? 2 : 1);
    const hs: number[] = [];
    el.querySelectorAll<HTMLElement>('[data-card]').forEach((n) => { hs[Number(n.dataset.card)] = n.offsetHeight + 50; });
    setHeights((old) => (hs.length === old.length && hs.some((h, i) => Math.abs(h - old[i]) > 2) ? hs : old));
  }, []);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [measure, cols]);

  return (
    <div className="smap" ref={box} style={{ ['--cols' as string]: cols }}>
      {arrange(heights, cols).map((col, ci) => (
        <ul className="smap-col" key={ci}>
          {col.map((i) => {
            const c = cards[i];
            return (
              <li key={c.title} className={`smap-card toned tone-${tones[i % tones.length]}`}>
                <div data-card={i}>
                  <H className="smap-h">{c.title}</H>
                  {c.text && <p className="smap-text">{c.text}</p>}
                  {c.items && <ul className="smap-chips">{c.items.map((x) => <li key={x}>{x}</li>)}</ul>}
                </div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
