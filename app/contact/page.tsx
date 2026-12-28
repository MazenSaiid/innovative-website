import type { Metadata } from 'next';
import { ogFor } from '@/lib/site';
import Image from 'next/image';
import { Reveal } from '@/components/Motion';
import Shapes from '@/components/Shapes';
import ContactForm from '@/components/ContactForm';
import { SERVICES } from '@/lib/services';

export const metadata: Metadata = {
  title: 'Contact Us: Book a Free Consultation',
  description:
    'Book your complimentary consultation with Innovative Work Solutions. Tell us about your goals and our team will propose the right outsourcing solution.',
  alternates: { canonical: '/contact' },
  openGraph: ogFor('/contact'),
};

export default function ContactPage() {
  return (
    <>
      <section className="band band-navy form-band contact-band" id="consultation">
        <Shapes variant="c" />
        <div className="wrap form-layout">
          <div className="form-intro">
            <p className="eyebrow eyebrow-light anim-in">Contact Us Now</p>
            <h1 className="anim-in" style={{ ['--d' as string]: '120ms' }}>Book your <span className="grad-text">complimentary consultation</span></h1>
            <p className="lead lead-light anim-in" style={{ ['--d' as string]: '240ms' }}>
              Tell us about your business and goals. Our team will get back to you shortly to explore the right solution for you.
            </p>
            <Reveal className="contact-photo" effect="zoom">
              <Image src="/images/agent-smile.jpg" alt="Smiling Innovative customer support specialist with a headset at her desk" fill sizes="(max-width: 900px) 100vw, 560px" quality={90} style={{ objectPosition: '50% 30%' }} />
              <span className="c-dot c1" /><span className="c-dot c2" /><span className="c-dot c3" />
            </Reveal>
          </div>
          <Reveal className="form-card" effect="right">
            <h2 className="form-title">Tell us about your project</h2>
            <ContactForm services={SERVICES.map((s) => s.title)} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
