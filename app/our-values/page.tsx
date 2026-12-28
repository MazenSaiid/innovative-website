import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Reveal, Spotlight } from '@/components/Motion';
import Orbit from '@/components/Orbit';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';
import { CONSULT_HREF, ogFor } from '@/lib/site';
import type { IconName } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Our Values: People First & Partnership',
  description:
    'Our values: People First, Think Innovatively, Deliver Together, and our promise of Care, Excellence, Agility and Integrity.',
  alternates: { canonical: '/our-values' },
  openGraph: ogFor('/our-values'),
};

const VALUES: { icon: IconName; title: string; lead: string; body: string[]; close: string[] }[] = [
  {
    icon: 'users',
    title: 'People First',
    lead: 'We believe great business results start with great people.',
    body: [
      'We put our Innovators first by creating an environment where people feel supported, valued, empowered, and motivated to perform at their best.',
      'Our people-first culture is built around engagement, wellbeing, leadership involvement, continuous learning, and meaningful opportunities to grow.',
    ],
    close: ['When our people thrive, our clients thrive.'],
  },
  {
    icon: 'bulb',
    title: 'Think Innovatively',
    lead: "We don't believe in one-size-fits-all outsourcing.",
    body: [
      'We challenge conventional approaches, look for smarter ways to work, embrace technology, and continuously improve our processes to create solutions that are more efficient, flexible, and valuable.',
    ],
    close: ["Innovation is not just what we do. It's how we think."],
  },
  {
    icon: 'hand',
    title: 'Deliver Together',
    lead: 'We see every client relationship as a partnership.',
    body: [
      'Our teams work collaboratively with our clients, combining operational expertise, transparency, accountability, and shared goals to create measurable results.',
    ],
    close: ["We don't simply take on processes.", 'We take ownership of outcomes.'],
  },
];

const PROMISE: { icon: IconName; title: string; lead: string; body: string }[] = [
  { icon: 'heart', title: 'Care', lead: 'We care about people.', body: 'We care about our Innovators, our clients, and the customers we serve.' },
  { icon: 'star', title: 'Excellence', lead: 'We strive for excellence.', body: 'We continuously raise the standard through quality, accountability, training, and performance.' },
  { icon: 'zap', title: 'Agility', lead: 'We adapt and move forward.', body: "Business changes quickly. We stay flexible, respond fast, and scale with our clients' needs." },
  { icon: 'shield', title: 'Integrity', lead: 'We do the right thing.', body: 'We build relationships on trust, transparency, accountability, and doing what is right.' },
];

export default function OurValuesPage() {
  return (
    <>
      <section className="page-hero page-hero-photo">
        <div className="page-hero-bg" aria-hidden="true">
          <Image src="/images/great-people-wall.jpg" alt="" fill priority sizes="100vw" quality={75} />
        </div>
        <Shapes variant="c" />
        <div className="wrap page-hero-grid">
          <div>
            <p className="eyebrow eyebrow-light anim-in">Our Values</p>
            <h1 className="anim-in" style={{ ['--d' as string]: '120ms' }}>
              Great business results start <span className="grad-text">with great people.</span>
            </h1>
            <p className="lead lead-light anim-in" style={{ ['--d' as string]: '240ms' }}>
              Our culture, principles, and commitments to our Innovators, our clients, and our business partners.
            </p>
            <div className="btn-row anim-in" style={{ ['--d' as string]: '360ms' }}>
              <a href="#values" className="btn btn-aqua"><span>Our values</span><Icon name="arrow" /></a>
              <a href="#promise" className="btn btn-glass"><span>Our promise</span></a>
            </div>
          </div>
          <Orbit icons={['heart', 'star', 'zap', 'shield', 'users', 'bulb', 'hand']} speed={50} />
        </div>
      </section>

      <section className="band" id="values">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Our Values</p>
            <h2>What we believe in</h2>
          </Reveal>
          <div className="bento values-bento">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 120} className={`cell ${['b-wide', '', 'b-full'][i]}`}>
                <Spotlight as="article" className={`card toned tone-${(['blue', 'aqua', 'navy'] as const)[i % 3]} value-card`}>
                  <span className="bg-ic" aria-hidden="true"><Icon name={v.icon} /></span>
                  <span className="card-ic"><Icon name={v.icon} /></span>
                  <h3>{v.title}</h3>
                  <p className="strong">{v.lead}</p>
                  {v.body.map((b) => <p key={b}>{b}</p>)}
                  <p className="quote">{v.close.map((c) => <span key={c}>{c}</span>)}</p>
                </Spotlight>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-navy" id="promise">
        <Shapes variant="b" />
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow eyebrow-light">Our Promise</p>
            <h2>Our promise</h2>
          </Reveal>
          <div className="grid-cards g4">
            {PROMISE.map((p, i) => (
              <Reveal key={p.title} delay={i * 100} className="cell">
                <article className={`card toned tone-${(["blue", "aqua"] as const)[i % 2]} flip`}>
                  <span className="card-ic"><Icon name={p.icon} /></span>
                  <h3>{p.title}</h3>
                  <p className="strong">{p.lead}</p>
                  <p>{p.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="promise-close">
            <Reveal className="promise-photo" effect="left">
              <Image src="/images/promise-team.jpg" alt="Smiling Innovative team member in front of the Our Promise wall: Care, Excellence, Agility and Integrity" fill sizes="(max-width: 960px) 100vw, 460px" quality={90} style={{ objectPosition: '50% 35%' }} />
            </Reveal>
            <Reveal className="promise-text" effect="right">
              <p>Our Promise is more than a statement.</p>
              <p className="grad-text">It is how we show up every day.</p>
              <Link href={CONSULT_HREF} className="btn btn-aqua"><span>Book Your Complimentary Consultation</span><Icon name="arrow" /></Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
