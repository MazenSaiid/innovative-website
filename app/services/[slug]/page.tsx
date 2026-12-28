import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Reveal } from '@/components/Motion';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';
import JsonLd from '@/components/JsonLd';
import { ServiceList, ServiceMap } from '@/components/ServiceLists';
import { SERVICES, SERVICE_PHOTO, getService, toneOf } from '@/lib/services';
import { MORE, STEPS } from '@/lib/service-content';

import { CONSULT_HREF, SITE, ogFor } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

const SEO_TITLE: Record<string, string> = {
  healthcare: 'Healthcare BPO & Medical Scribe Services',
  'customer-support': 'Call Center & Customer Support Outsourcing',
  'back-office': 'Back-Office Outsourcing & Data Entry',
  'sales-business-support': 'Telemarketing, Lead Generation & Tele-Sales',
  'business-solutions-it': 'IT, Software & HR Outsourcing Services',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: SEO_TITLE[s.slug] || s.title,
    description: s.short.length > 155 ? s.short.slice(0, 152).replace(/\s+\S*$/, '') + '…' : s.short,
    keywords: s.keywords,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: ogFor(`/services/${s.slug}`),
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  const more = MORE[s.slug] || { blocks: [], faqs: [] };
  const faqs = [...s.faqs, ...more.faqs];

  return (
    <>
      <section className="page-hero page-hero-sm page-hero-photo">
        <div className="page-hero-bg" aria-hidden="true">
          <Image src={SERVICE_PHOTO[s.slug].banner.src} alt="" fill priority sizes="100vw" quality={75} style={{ objectPosition: SERVICE_PHOTO[s.slug].banner.pos }} />
        </div>
        <Shapes variant="c" />
        <div className="wrap">
          <nav className="crumbs anim-in" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span>/</span><Link href="/services">Services</Link><span>/</span><span aria-current="page">{s.title}</span>
          </nav>
          <div className="detail-head">
            <span className={`detail-ic toned tone-${toneOf(s.slug)} anim-in`} style={{ ['--d' as string]: '100ms' }}><Icon name={s.icon} /></span>
            <div>
              <h1 className="anim-in" style={{ ['--d' as string]: '160ms' }}>{s.title}</h1>
              <p className="lead lead-light anim-in" style={{ ['--d' as string]: '260ms' }}>{s.short}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap detail-grid">
          <div>
            <Reveal className="prose">
              <h2>Outsourced {s.title.toLowerCase()} from Egypt</h2>
              {s.intro.map((p) => <p key={p}>{p}</p>)}
            </Reveal>
            {more.blocks.map((b) => (
              <Reveal key={b.title} className="prose">
                <h2>{b.title}</h2>
                {b.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {b.points && <ul className="ticks">{b.points.map((x) => <li key={x}><Icon name="check" />{x}</li>)}</ul>}
              </Reveal>
            ))}
            <Reveal className="prose">
              <h2>How we work with you</h2>
              <ol className="steps-list">
                {STEPS.map((st, i) => (
                  <li key={st.t}><span className="sn">{i + 1}</span><div><h3>{st.t}</h3><p>{st.d}</p></div></li>
                ))}
              </ol>
            </Reveal>
          </div>
          <aside className="detail-aside">
            <Reveal className="card aside-card">
              <h2 className="h3">Why choose Innovative</h2>
              <ul className="ticks">{s.benefits.map((b) => <li key={b}><Icon name="check" />{b}</li>)}</ul>
              <Link href={CONSULT_HREF} className="btn btn-aqua"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
            </Reveal>
          </aside>
        </div>
      </section>

      <section className="band band-light detail-list">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Complete service list</p>
            <h2>What&apos;s included</h2>
          </Reveal>
          {s.groups ? <ServiceMap groups={s.groups} level={3} tones={['blue', 'aqua', 'navy']} /> : <ServiceList items={s.items ?? []} level={3} tones={['blue', 'aqua', 'navy']} />}
        </div>
      </section>

      <section className="band">
        <div className="wrap faq-wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">FAQ</p>
            <h2>{s.title}: frequently asked questions</h2>
          </Reveal>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}<span className="pm" aria-hidden="true" /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-light">
        <div className="wrap">
          <Reveal className="sec-head center"><p className="eyebrow">Explore more</p><h2>Other services</h2></Reveal>
          <div className="grid-cards svc-grid" data-few={others.length <= 6 || undefined}>
            {others.map((o, i) => (
              <Reveal key={o.slug} delay={(i % 4) * 80} className="cell">
                <Link href={`/services/${o.slug}`} className={`card svc-card toned tone-${toneOf(o.slug)}`}>
                  <span className="card-ic"><Icon name={o.icon} /></span>
                  <h3>{o.title}</h3>
                  <p className="clamp">{o.short}</p>
                  <span className="more">Learn more <Icon name="arrow" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            name: s.title,
            description: s.short,
            serviceType: s.title,
            url: `${SITE.url}/services/${s.slug}`,
            provider: { '@id': `${SITE.url}/#organization` },
            areaServed: 'Worldwide',
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.url}/services` },
              { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE.url}/services/${s.slug}` },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />
    </>
  );
}
