import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/LegalPage';
import { CONTACT, SITE, LEGAL, GA_ID, ogFor } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Innovative Work Solutions collects, uses and protects personal data submitted through our website, consultation form and job applications.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: ogFor('/privacy-policy'),
};

/* Text approved by Salma Amr (December 2026). The contact email comes from CONTACT.email (lib/site.ts):
   marketing, business development and IT are still deciding the final inquiries address. */
export default function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy" updated={LEGAL.updated}>
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {SITE.name} (&ldquo;Innovative&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;), {CONTACT.address}.
        We are responsible for the personal data collected through this website.
      </p>
      <p>This policy covers our website only. When we provide services to our clients, we handle their data under our agreements with them.</p>

      <h2>2. Personal data we collect</h2>
      <p>We only collect the information you choose to send us, and basic technical information needed to run the website:</p>
      <ul>
        <li><b>Consultation form:</b> full name, email address, phone number, company name (optional), the service you are interested in (optional) and your message.</li>
        <li><b>Job application form:</b> full name, email address, phone number and your CV, which may include your education, work history and other details you choose to include.</li>
        <li><b>Communications:</b> the content of emails you send us.</li>
        <li><b>Technical data:</b> our hosting provider automatically processes basic technical information, such as IP address, browser type and the pages requested, to deliver the website securely and prevent abuse.</li>
        {GA_ID ? (
          <li><b>Analytics cookies, only with your consent:</b> if you accept cookies, we use Google Analytics to understand how visitors use the website. See section 7.</li>
        ) : (
          <li><b>No analytics or tracking:</b> we do not use analytics or tracking cookies. See section 7.</li>
        )}
      </ul>

      <h2>3. How we use your data</h2>
      <ul>
        <li>To respond to your consultation request and discuss our services with you.</li>
        <li>To review your job application, contact you about the recruitment process and assess your suitability for current openings.</li>
        <li>To send you an automatic email confirming that we received your request or application.</li>
        <li>To keep the website secure, prevent spam and abuse, and improve the website.</li>
        <li>To meet our legal obligations.</li>
      </ul>
      <p>
        We do not sell your personal data, and we do not use it for automated decision-making. We do not send newsletters or marketing
        emails through this website.
      </p>

      <h2>4. Legal basis</h2>
      <p>
        We process your data because you asked us to (to answer your request or consider your application, which are steps taken before
        a possible contract), on the basis of our legitimate interest in running and protecting our business and website, with your consent
        where required{GA_ID ? ' (for example, analytics cookies)' : ''}, and to comply with legal obligations.
      </p>

      <h2>5. Who receives your data</h2>
      <ul>
        <li>
          <b>Our teams:</b> consultation requests go to our marketing and business development teams; job applications go to our HR team and
          the hiring managers involved. Form submissions are delivered by email and are not stored on the website.
        </li>
        <li>
          <b>Service providers</b> that help us run the website and email, such as our hosting and email providers
          {GA_ID ? ' and, only with your consent, Google Analytics' : ''}. They process data only on our instructions.
        </li>
        <li><b>Authorities</b>, only where required by law.</li>
      </ul>

      <h2>6. How long we keep your data</h2>
      <ul>
        <li>Consultation requests: up to {LEGAL.retentionInquiries} after our last contact, unless we start working together.</li>
        <li>Job applications and CVs: {LEGAL.retentionApplications} after the recruitment decision, unless you ask us to delete them sooner.</li>
        <li>Technical logs: only for the limited period needed for security.</li>
      </ul>

      <h2>7. Cookies</h2>
      {GA_ID ? (
        <p>
          The website does not use tracking cookies unless you agree. We use Google Analytics only if you accept cookies. On your first
          visit, a banner asks for your consent with Accept and Decline options, and analytics cookies are set only if you click Accept.
          You can change your choice at any time using &ldquo;Cookie settings&rdquo; in the website footer, or by clearing cookies in your browser.
        </p>
      ) : (
        <p>The website does not use analytics or tracking cookies. It only uses what is technically needed to work.</p>
      )}

      <h2>8. Your rights</h2>
      <p>Depending on the law that applies to you, you can ask us to:</p>
      <ul>
        <li>access the personal data we hold about you and receive a copy;</li>
        <li>correct inaccurate or incomplete data;</li>
        <li>delete your data, or restrict or object to its processing;</li>
        <li>withdraw your consent at any time, without affecting processing before you withdraw it.</li>
      </ul>

      <h2>9. Security</h2>
      <p>
        We use appropriate technical and organizational measures to protect personal data. All pages use HTTPS, so data you send through
        our forms is encrypted in transit. Form submissions are not stored on the website, access to the website&rsquo;s code is restricted,
        and our forms are protected against spam and abuse.
      </p>

      <h2>10. Children</h2>
      <p>Our website is intended for businesses and job applicants aged 18 or over. We do not knowingly collect personal data from anyone under 18.</p>

      <h2>11. Changes to this policy</h2>
      <p>We may update this policy from time to time. The latest version is always available on this page, with the date it was last updated.</p>

      <p>See also our <Link href="/terms-of-service">Terms of Service</Link>.</p>
    </LegalPage>
  );
}
