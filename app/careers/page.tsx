import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment } from 'react';
import { Reveal } from '@/components/Motion';
import Icon from '@/components/Icon';
import Shapes from '@/components/Shapes';
import ApplyForm from '@/components/ApplyForm';
import { LANGUAGE_COUNT, ogFor } from '@/lib/site';
import type { IconName } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Careers in Cairo: Join Our BPO Team',
  description:
    'Join Innovative Work Solutions in Cairo. Customer support, healthcare, back-office and sales careers for multilingual talent. Apply online.',
  alternates: { canonical: '/careers' },
  openGraph: ogFor('/careers'),
};

/* Taken from our People First value. */
const WHY: { icon: IconName; title: string; text: string; photo: string; alt: string }[] = [
  { icon: 'users', title: 'People first', text: 'An environment where people feel supported, valued, empowered, and motivated to perform at their best.', photo: '/images/agent-glasses.jpg', alt: 'Smiling Innovative team member wearing a headset at his workstation' },
  { icon: 'bulb', title: 'Continuous learning', text: 'Training and professional development that help you grow your skills and your career.', photo: '/images/agent-focus.jpg', alt: 'Innovative team member focused on a customer call' },
  { icon: 'trend', title: 'Room to grow', text: 'Meaningful opportunities to grow, with leadership that is involved and invested in your success.', photo: '/images/agent-jacket.jpg', alt: 'Confident Innovative team member with a headset at his workstation' },
  { icon: 'heart', title: 'Wellbeing & engagement', text: 'A culture built around engagement and wellbeing, because when our people thrive, our clients thrive.', photo: '/images/agent-desk.jpg', alt: 'Innovative team member smiling at her desk' },
];

export default function CareersPage() {
  return (
    <>
      <section className="hero-careers page-hero-photo">
        <div className="page-hero-bg" aria-hidden="true">
          <Image src="/images/puzzle-wall.jpg" alt="" fill priority sizes="100vw" quality={75} />
        </div>
        <Shapes variant="a" />
        <div className="careers-mark" aria-hidden="true">
          <Image src="/images/mark-white.png" alt="" width={600} height={433} sizes="520px" />
        </div>
        <div className="wrap center hero-careers-in">
          <p className="badge anim-in"><i />Join Us</p>
          <h1 className="glow-title big">
            <span className="w1">Pure</span> <span className="w2">Potential</span>
          </h1>
          <p className="lead lead-light anim-in" style={{ ['--d' as string]: '600ms' }}>
            Build your career with a multilingual team in Cairo serving clients around the world.
          </p>
          <a href="#apply" className="btn btn-aqua anim-in" style={{ ['--d' as string]: '750ms' }}><span>Apply now</span><Icon name="plus" /></a>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal className="sec-head center">
            <p className="eyebrow">Life at Innovative</p>
            <h2>Why join our Innovators</h2>
            <p className="lead">We believe great business results start with great people.</p>
          </Reveal>
          {/* Each benefit card sits next to a photo; the pairs alternate sides (zig-zag) */}
          <div className="perk-zigzag">
            {WHY.map((w, i) => (
              <Fragment key={w.title}>
                <Reveal delay={i * 80} className="cell perk-card">
                  <article className={`card toned tone-${(['blue', 'aqua', 'navy', 'light'] as const)[i % 4]} value-card`}>
                    <span className="card-ic"><Icon name={w.icon} /></span>
                    <h3>{w.title}</h3>
                    <p>{w.text}</p>
                  </article>
                </Reveal>
                <Reveal delay={i * 80 + 40} effect="zoom" className="team-photo perk-photo">
                  <Image src={w.photo} alt={w.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 300px" quality={90} />
                </Reveal>
              </Fragment>
            ))}
          </div>
          <Reveal className="lang-strip">
            <p><Icon name="lang" />We hire speakers of <b>{LANGUAGE_COUNT}+ languages</b></p>
          </Reveal>
        </div>
      </section>

      <section className="band band-navy form-band" id="apply">
        <Shapes variant="b" />
        <div className="wrap form-layout">
          <Reveal className="form-intro">
            <p className="eyebrow eyebrow-light">Apply now</p>
            <h2>Send us your application</h2>
            <p className="lead lead-light">Fill in your details and upload your CV. Our HR team reviews every application and will contact you if your profile matches an opening.</p>
            <ul className="steps">
              <li><span>1</span>Submit your details and CV</li>
              <li><span>2</span>Our HR team reviews your profile</li>
              <li><span>3</span>We contact you for the next steps</li>
            </ul>
          </Reveal>
          <Reveal className="form-card" effect="right"><ApplyForm /></Reveal>
        </div>
      </section>
    </>
  );
}
