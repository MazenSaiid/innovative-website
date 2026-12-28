import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { CONTACT, SITE, LEGAL, ogFor } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that apply when you use the Innovative Work Solutions website, including content, intellectual property, links and liability.',
  alternates: { canonical: '/terms-of-service' },
  openGraph: ogFor('/terms-of-service'),
};

/* Text approved by Salma Amr (December 2026). The contact email comes from CONTACT.email (lib/site.ts). */
export default function TermsOfService() {
  return (
    <LegalPage title="Terms of Service" updated={LEGAL.updated}>
      <h2>1. About these terms</h2>
      <p>
        These terms apply to your use of this website, operated by {SITE.name} (&ldquo;Innovative&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), {CONTACT.address}.
        By using the website, you agree to these terms. If you do not agree, please do not use the website.
      </p>
      <p>
        Our services are provided under separate written agreements with each client, and these terms do not create a client relationship.
        If anything in these terms conflicts with a signed client agreement, the agreement prevails.
      </p>

      <h2>2. Use of the website</h2>
      <ul>
        <li>Use the website only for lawful purposes and in a way that does not harm the website, us or other users.</li>
        <li>Do not attempt to gain unauthorized access to the website, its servers or any connected systems.</li>
        <li>Do not send spam, malicious files or false information through our forms.</li>
        <li>Information you submit, including in job applications, must be accurate and must be yours to share.</li>
      </ul>

      <h2>3. Website content</h2>
      <p>
        The content on this website is provided for general information about our company and services. We work to keep it accurate and
        up to date, but it does not constitute an offer, a contract or professional advice, and figures such as cost savings are indicative.
        Specific services, prices and service levels are agreed in writing with each client.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        The Innovative name, logo, brand elements, text, graphics and design of this website belong to {SITE.name} or its licensors and are
        protected by intellectual property laws. You may view and share pages for personal or internal business purposes, but you may not
        copy, modify or reuse our content or brand without our written permission.
      </p>

      <h2>5. Links to other websites</h2>
      <p>
        The website links to third-party sites such as Facebook, Instagram, LinkedIn, WhatsApp and Google Maps. We are not responsible for
        the content or privacy practices of those sites.
      </p>

      <h2>6. Job applications</h2>
      <p>
        Submitting an application does not guarantee an interview or employment. We will contact applicants whose profile matches an opening.
        How we handle your application data is explained in our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>

      <h2>7. Availability and liability</h2>
      <p>
        We aim to keep the website available and secure, but we do not guarantee that it will always be uninterrupted or error-free.
        To the extent permitted by law, we are not liable for any loss arising from the use of, or inability to use, this website or
        reliance on its content. Nothing in these terms limits liability that cannot be limited by law.
      </p>

      <h2>8. Privacy</h2>
      <p>Our <Link href="/privacy-policy">Privacy Policy</Link> explains how we collect and use personal data submitted through the website.</p>

      <h2>9. Changes</h2>
      <p>We may update these terms from time to time. The latest version is always available on this page, with the date it was last updated.</p>

      <h2>10. Governing law</h2>
      <p>These terms are governed by the laws of {LEGAL.governingLaw}, and disputes are subject to the jurisdiction of {LEGAL.courts}.</p>
    </LegalPage>
  );
}
