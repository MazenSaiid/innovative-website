import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { CONTACT, SITE, LEGAL } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Innovative Work Solutions collects, uses and protects personal data submitted through our website, consultation form and job applications.',
  alternates: { canonical: '/privacy-policy' },
};

/* DRAFT: to be approved by management / legal advisor before launch. */
export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated={LEGAL.updated}>
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {SITE.name} (&ldquo;Innovative&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), headquartered in {CONTACT.address}.
        We are responsible for the personal data collected through this website. For any privacy question or request, contact us at{' '}
        <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
      </p>

      <h2>2. Personal data we collect</h2>
      <p>We only collect the information you choose to send us:</p>
      <ul>
        <li><b>Consultation and contact form:</b> name, email address, phone number, company name (optional), the service you are interested in, and your message.</li>
        <li><b>Job applications:</b> name, email address, phone number and your CV (which may include education, work history and other details you choose to include).</li>
        <li><b>Communications:</b> the content of emails or WhatsApp messages you send us.</li>
        <li><b>Technical data:</b> our hosting provider automatically processes basic technical information (such as IP address, browser type and the pages requested) to deliver the website securely and prevent abuse.</li>
        <li><b>Analytics cookies (only with your consent):</b> if you accept cookies, we use Google Analytics to understand how visitors use the website. See section 7.</li>
      </ul>
      <p>Please do not include sensitive information (for example health information or ID numbers) in our forms or your CV unless it is necessary.</p>

      <h2>3. How we use your data</h2>
      <ul>
        <li>To respond to your consultation request or inquiry and to discuss our services with you.</li>
        <li>To review your job application, contact you about the recruitment process and assess your suitability for current or future roles.</li>
        <li>To send you an automatic confirmation that we received your request or application.</li>
        <li>To keep the website secure, prevent spam and fraud, and improve the website.</li>
        <li>To meet our legal obligations.</li>
      </ul>
      <p>We do not sell your personal data and we do not use it for automated decision-making.</p>

      <h2>4. Legal basis</h2>
      <p>
        We process your data because you asked us to (to answer your request or consider your application, which are steps taken before
        a possible contract), on the basis of our legitimate interest in running and protecting our business and website, with your consent
        where required (for example analytics cookies), and to comply with legal obligations. This applies under Egypt&rsquo;s Personal Data
        Protection Law (Law No. 151 of 2020) and, for visitors in the European Economic Area or the United Kingdom, the GDPR.
      </p>

      <h2>5. Who receives your data</h2>
      <ul>
        <li><b>Our teams:</b> consultation requests go to our marketing and sales team; job applications go to our HR team.</li>
        <li><b>Service providers</b> who help us run the website and email (hosting, email delivery and, with consent, analytics). They process data only on our instructions.</li>
        <li><b>Authorities</b>, only where required by law.</li>
      </ul>
      <p>
        Some of these providers may store data outside Egypt (for example in the European Union or the United States). When this happens we
        rely on appropriate safeguards required by applicable law.
      </p>

      <h2>6. How long we keep your data</h2>
      <ul>
        <li>Consultation and contact requests: up to {LEGAL.retentionInquiries} after our last contact, unless we start working together.</li>
        <li>Job applications and CVs: up to {LEGAL.retentionApplications} so we can consider you for future openings, unless you ask us to delete them sooner.</li>
        <li>Technical logs: for a limited period needed for security.</li>
      </ul>

      <h2>7. Cookies</h2>
      <p>
        The website works without tracking cookies. If we enable Google Analytics, a banner will ask for your consent first, and analytics
        cookies are only set if you click &ldquo;Accept&rdquo;. You can change your choice at any time using &ldquo;Cookie settings&rdquo; in the website footer,
        or by clearing cookies in your browser.
      </p>

      <h2>8. Your rights</h2>
      <p>Depending on the law that applies to you, you can ask us to:</p>
      <ul>
        <li>access the personal data we hold about you and receive a copy;</li>
        <li>correct inaccurate or incomplete data;</li>
        <li>delete your data, or restrict or object to its processing;</li>
        <li>withdraw your consent at any time (this does not affect processing before withdrawal).</li>
      </ul>
      <p>
        To exercise these rights, email <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. You also have the right to complain to the data
        protection authority in your country (in Egypt, the Personal Data Protection Center).
      </p>

      <h2>9. Security</h2>
      <p>
        We use appropriate technical and organizational measures to protect personal data, in line with our ISO 27001 certified information
        security management. Data sent through our forms is encrypted in transit (HTTPS).
      </p>

      <h2>10. Children</h2>
      <p>Our website and services are intended for businesses and job applicants who are adults. We do not knowingly collect data from children.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy from time to time. The latest version is always available on this page, with the date it was last updated.</p>

      <p>See also our <Link href="/terms-of-service">Terms of Service</Link>.</p>
    </LegalPage>
  );
}
