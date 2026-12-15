import Link from 'next/link';
import Shapes from './Shapes';
import type { ReactNode } from 'react';

export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section className="page-hero page-hero-sm">
        <Shapes variant="c" />
        <div className="wrap">
          <nav className="crumbs anim-in" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span aria-current="page">{title}</span></nav>
          <h1 className="anim-in" style={{ ['--d' as string]: '120ms' }}>{title}</h1>
          <p className="lead lead-light anim-in" style={{ ['--d' as string]: '220ms' }}>Last updated: {updated}</p>
        </div>
      </section>
      <section className="band">
        <div className="wrap legal">{children}</div>
      </section>
    </>
  );
}
