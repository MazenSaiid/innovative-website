import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal, Counter, Spotlight } from '@/components/Motion';
import Carousel from '@/components/Carousel';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';
import JsonLd from '@/components/JsonLd';
import { CONSULT_HREF, GLANCE, LANGUAGES, LANGUAGE_COUNT, CERTIFICATIONS, COST_EFFICIENCY, ogFor } from '@/lib/site';
import { SERVICES, toneOf } from '@/lib/services';
import { GALLERY } from '@/lib/gallery';

export const metadata: Metadata = {
  title: { absolute: 'Innovative Work Solutions | BPO Company in Egypt' },
  description:
    'Multilingual BPO company in Cairo, Egypt: customer support, healthcare, back-office, sales and IT outsourcing. Up to 60% lower operational costs.',
  alternates: { canonical: '/' },
  openGraph: ogFor('/'),
};

const HOME_FAQ = [
  { q: 'What does Innovative Work Solutions do?', a: 'We are a BPO (business process outsourcing) company headquartered in Cairo, Egypt, with a global presence in the USA and India. We deliver multilingual customer support, healthcare operations, back-office operations, sales and business support, and business solutions and IT services.' },
  { q: 'Why outsource to Egypt?', a: 'Egypt combines a young, highly educated and multilingual workforce, a strategic location with strong time-zone coverage for Europe, Africa, Asia, the Middle East and the Americas, a deep talent pool that scales quickly, and a compelling cost-to-quality ratio.' },
  { q: 'Which languages do your teams support?', a: `Our teams support ${LANGUAGE_COUNT}+ languages, including ${LANGUAGES.slice(0, -1).join(', ')} and ${LANGUAGES[LANGUAGES.length - 1]}.` },
  { q: 'Are you HIPAA compliant and ISO certified?', a: 'Yes. Our operations follow HIPAA compliance requirements and we are ISO 27001 certified for information security.' },
  { q: 'How do I start working with Innovative?', a: 'Book a complimentary consultation. Our team will learn about your goals and propose the right solution and team structure for your business.' },
];

export default function OurStoryPage() {
  return (
    <>
      {/* HERO */}
      <section className="hero-story">
        <div className="hero-bg">
          <Image src="/images/building.jpg" alt="Innovative Work Solutions headquarters building in Cairo, Egypt, with the team at the entrance" fill priority sizes="100vw" quality={90} />
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <Shapes variant="a" />
        <div className="wrap hero-story-in hero-center">
          <h1 className="glow-title">
            <span className="w1">Let&apos;s</span> <span className="w2">Grow</span> <span className="w3">Together</span>
          </h1>
          <ul className="tagline">
            <li style={{ ['--d' as string]: '700ms' }}><i className="tdot d-amber" />Passionate service</li>
            <li style={{ ['--d' as string]: '850ms' }}><i className="tdot d-aqua" />Flexible solutions</li>
            <li style={{ ['--d' as string]: '1000ms' }}><i className="tdot d-red" />Lasting partnerships</li>
          </ul>
          <div className="btn-row anim-in" style={{ ['--d' as string]: '1150ms' }}>
            <Link href={CONSULT_HREF} className="btn btn-aqua"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
            <Link href="/services" className="btn btn-glass"><span>Explore our services</span></Link>
          </div>
        </div>
        <a href="#our-story" className="scroll-cue" aria-label="Scroll to Our Story"><span /></a>
      </section>

      {/* OUR STORY + WHY EGYPT CARDS */}
      <section className="band" id="our-story">
        <div className="wrap">
          <div className="duo">
            <Reveal as="article" className="story-card card toned tone-navy" effect="up">
              <div className="story-img">
                <Image src="/images/lounge-lets-grow.jpg" alt="Innovators relaxing in the office lounge in front of the Let's Grow wall" fill sizes="(max-width: 900px) 100vw, 640px" quality={90} />
              </div>
              <div className="story-body">
                <p className="eyebrow">Our Story</p>
                <h2>Who We Are</h2>
                <p>Innovative Work Solutions is a leading BPO provider headquartered in Cairo, Egypt, with a global presence in the USA and India.</p>
                <p>We deliver multilingual, high-quality customer support, healthcare operations, and back-office solutions tailored to global clients reliably, flexibly, and cost-efficiently.</p>
                <p>People are our strength. Our HR and operations teams recruit, train, and retain top talent to deliver excellence for every client.</p>
                <Link href="/our-values" className="btn btn-yellow"><span>Read more</span><Icon name="arrow" /></Link>
              </div>
            </Reveal>
            <Reveal as="article" className="story-card card toned tone-amber" effect="up" delay={150}>
              <div className="story-img">
                <Image src="/images/office-floor.jpg" alt="Innovative team members working on the operations floor in Cairo" fill sizes="(max-width: 900px) 100vw, 640px" quality={90} />
              </div>
              <div className="story-body">
                <p className="eyebrow">Why Egypt</p>
                <h2>A Strategic Hub for Global Outsourcing</h2>
                <p>Egypt combines talent, location, language capabilities, infrastructure, and cost efficiency, making it a strong strategic destination for global outsourcing.</p>
                <a href="#why-egypt" className="btn btn-navy"><span>Read more</span><Icon name="arrow" /></a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY CAROUSEL */}
      <section className="band band-light gallery-band">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Inside Innovative</p>
            <h2>Our people, our places</h2>
          </Reveal>
          <Reveal effect="zoom"><Carousel slides={GALLERY} interval={3000} label="Inside Innovative photo gallery" /></Reveal>
        </div>
      </section>

      {/* WHY EGYPT: cards of different sizes that fit together without empty space */}
      <section className="band" id="why-egypt">
        <div className="wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">Why Egypt</p>
            <h2>A strategic hub for global outsourcing</h2>
          </Reveal>
          <div className="bento egypt-bento">
            <Reveal as="article" className="card toned tone-blue b-wide" delay={0}>
              <span className="card-ic"><Icon name="lang" /></span>
              <h3>Multilingual Talent</h3>
              <p>Egypt offers a young, highly educated, and diverse workforce with strong capabilities across multiple languages.</p>
              <p>At Innovative, our teams support {LANGUAGE_COUNT}+ languages, enabling multilingual service delivery from a single hub.</p>
              <p className="b-stat"><span className="b-num"><Counter value={LANGUAGE_COUNT} suffix="+" /></span><span>languages supported</span></p>
            </Reveal>
            <Reveal as="article" className="card toned tone-light" delay={100}>
              <span className="card-ic"><Icon name="globe" /></span>
              <h3>Strategic Location</h3>
              <p>Located at the crossroads of Europe, Africa, Asia, and the Middle East, Egypt provides strong time-zone coverage and enables real-time collaboration across multiple markets.</p>
            </Reveal>
            <Reveal as="article" className="card toned tone-aqua" delay={200}>
              <span className="card-ic"><Icon name="users" /></span>
              <h3>Scalability</h3>
              <p>Egypt provides access to a deep and continuously expanding talent pool, allowing organizations to scale teams quickly as demand changes.</p>
            </Reveal>
            <Reveal as="article" className="card toned tone-navy b-full b-split" delay={0}>
              <div>
                <span className="card-ic"><Icon name="coins" /></span>
                <h3>Cost Efficiency</h3>
                <p>Operating from Egypt enables businesses to access highly skilled talent while benefiting from a compelling cost-to-quality ratio.</p>
                <p>Our materials position Egypt as offering operational costs up to {COST_EFFICIENCY}% lower than global averages, while our outsourcing model can enable clients to achieve significantly greater savings compared with traditional in-house or onshore models.</p>
              </div>
              <div className="cost-stat">
                <span className="cost-up">Up to</span>
                <span className="cost-num"><Counter value={COST_EFFICIENCY} suffix="%" /></span>
                <span className="cost-label">lower operational costs than global averages</span>
              </div>
            </Reveal>
          </div>
          <Reveal as="figure" className="presence-map" effect="zoom">
            <Image src="/images/global-presence-map.jpg" alt="World map showing Innovative Work Solutions locations in the USA, Egypt and India" width={2800} height={1445} sizes="(max-width: 1240px) 100vw, 1240px" quality={90} />
            <figcaption>Headquartered in Cairo, Egypt, with a global presence in the USA and India.</figcaption>
          </Reveal>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="band glance">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Innovative at a Glance</p>
            <h2>Innovative at a glance</h2>
            <ul className="cert-row">
              {CERTIFICATIONS.map((c) => <li key={c.title}><span className="cert-ic"><Icon name={c.icon} /></span><span><b>{c.title}</b><small>{c.sub}</small></span></li>)}
            </ul>
          </Reveal>
          <ul className="stats">
            {GLANCE.map((g, i) => (
              <Reveal as="li" key={g.label} className="stat" delay={i * 90}>
                <span className="stat-num"><Counter value={g.value} suffix={g.suffix} /></span>
                <span className="stat-label">{g.label}</span>
                <span className="stat-sub">{g.sub}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section className="band band-light">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Our Services</p>
            <h2>Comprehensive solutions. One strategic partner.</h2>
            <p className="lead">Outsourcing, business and technology solutions that help organizations streamline operations, enhance customer experiences and grow.</p>
          </Reveal>
          <div className="grid-cards svc-grid" data-few={SERVICES.length <= 6 || undefined}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.slug} delay={(i % 3) * 90} className="cell">
                <Spotlight href={`/services/${s.slug}`} className={`card svc-card toned tone-${toneOf(s.slug)}`}>
                  <span className="card-ic"><Icon name={s.icon} /></span>
                  <h3>{s.title}</h3>
                  <p className="clamp">{s.short}</p>
                  <span className="more">Learn more <Icon name="arrow" /></span>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="band">
        <div className="wrap faq-wrap">
          <Reveal className="sec-head">
            <p className="eyebrow">FAQ</p>
            <h2>Frequently asked questions</h2>
            <p className="lead">Everything you need to know about outsourcing with Innovative Work Solutions.</p>
            <Link href={CONSULT_HREF} className="btn btn-blue"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
          </Reveal>
          <div className="faq">
            {HOME_FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}<span className="pm" aria-hidden="true" /></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: HOME_FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }}
      />
    </>
  );
}
