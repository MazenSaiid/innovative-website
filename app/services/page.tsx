import type { Metadata } from 'next';
import Link from 'next/link';
import { Reveal } from '@/components/Motion';
import Orbit from '@/components/Orbit';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';
import ServicesExplorer from '@/components/ServicesExplorer';
import JsonLd from '@/components/JsonLd';
import { CONSULT_HREF, SITE, ogFor } from '@/lib/site';
import { SERVICES } from '@/lib/services';

export const metadata: Metadata = {
  title: 'BPO Services: CX, Healthcare, Back Office & IT',
  description:
    'Healthcare support, inbound & outbound customer support, back-office, sales and IT outsourcing services delivered from Egypt.',
  alternates: { canonical: '/services' },
  openGraph: ogFor('/services'),
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <Shapes variant="c" />
        <div className="wrap page-hero-grid">
          <div>
            <p className="eyebrow eyebrow-light anim-in">Our Services</p>
            <h1 className="anim-in" style={{ ['--d' as string]: '120ms' }}>
              Comprehensive Solutions. <span className="grad-text">One Strategic Partner.</span>
            </h1>
            <p className="lead lead-light anim-in" style={{ ['--d' as string]: '240ms' }}>
              At Innovative Work Solutions, we deliver integrated outsourcing, business, and technology solutions designed to help organizations streamline operations, enhance customer experiences, and achieve sustainable growth. From healthcare operations to customer experience, back-office management, and business development, our solutions are tailored to meet the evolving needs of businesses across industries.
            </p>
            <div className="btn-row anim-in" style={{ ['--d' as string]: '360ms' }}>
              <Link href={CONSULT_HREF} className="btn btn-aqua"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
              <a href="#categories" className="btn btn-glass"><span>Explore services</span></a>
            </div>
          </div>
          <Orbit icons={SERVICES.map((s) => s.icon).concat(['headset', 'globe', 'users'])} speed={36} />
        </div>
      </section>

      <section className="band" id="categories">
        <div className="wrap">
          <Reveal className="sec-head center">
            <h2 className="title-xl">Our Services</h2>
          </Reveal>
          <ServicesExplorer services={SERVICES} />
        </div>
      </section>

      <section className="band band-navy cta-band">
        <Shapes variant="b" />
        <div className="wrap center">
          <Reveal>
            <h2>Let&apos;s Build Something Great Together.</h2>
            <p className="lead lead-light">Every business has different challenges, goals, and opportunities. Let&apos;s explore how Innovative Work Solutions can help you find the right solutions to move your business forward.</p>
            <Link href={CONSULT_HREF} className="btn btn-aqua"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
          </Reveal>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'Innovative Work Solutions services',
          itemListElement: SERVICES.map((s, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'Service', name: s.title, description: s.short, url: `${SITE.url}/services/${s.slug}`, provider: { '@id': `${SITE.url}/#organization` } },
          })),
        }}
      />
    </>
  );
}
