import Link from 'next/link';
import Image from 'next/image';
import { NAV, SITE, CONTACT, SOCIAL, WHATSAPP_DISPLAY, CONSULT_HREF, APPLY_HREF, GA_ID, CERTIFICATIONS } from '@/lib/site';
import { CookieSettingsLink } from './Analytics';
import { SERVICES } from '@/lib/services';
import SocialLinks from './SocialLinks';
import Icon, { SocialIcon } from './Icon';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="foot-shapes" aria-hidden="true"><span /><span /><span /></div>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <Image src="/images/logo-horizontal-white.png" alt="Innovative Work Solutions" width={1200} height={221} sizes="220px" />
            <p>Innovative Work Solutions is a leading provider of professional outsourcing services, headquartered in {SITE.hq}, with a global presence in the USA and India.</p>
            <SocialLinks />
          </div>
          <nav aria-label="Footer: pages">
            <h3 className="foot-h">Quick links</h3>
            <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Footer: services">
            <h3 className="foot-h">Services</h3>
            <ul>{SERVICES.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
          </nav>
          <div>
            <h3 className="foot-h">Get in touch</h3>
            <ul className="foot-contact">
              <li><Icon name="pin" /><address>{CONTACT.mapsUrl ? <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${CONTACT.address} (open in Google Maps)`}>{CONTACT.address}</a> : CONTACT.address}<br />Global presence: USA · India</address></li>
              {SOCIAL.whatsapp && (
                <li><SocialIcon name="whatsapp" /><a href={SOCIAL.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={`Chat with us on WhatsApp: ${WHATSAPP_DISPLAY}`}>{WHATSAPP_DISPLAY}</a></li>
              )}
              <li><Icon name="mail" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><Icon name="cal" /><Link href={CONSULT_HREF}>Request a consultation</Link></li>
              <li><Icon name="brief" /><Link href={APPLY_HREF}>Apply for a job</Link></li>
            </ul>
            <ul className="badges">
              {CERTIFICATIONS.map((c) => <li key={c.title}><Icon name={c.icon} />{c.title}</li>)}
            </ul>
          </div>
        </div>

        <div className="foot-bot">
          <span>© {year} Innovative Work Solutions. All Rights Reserved.</span>
          <span className="foot-legal">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
            {GA_ID && <CookieSettingsLink />}
          </span>
          <span className="dots" aria-hidden="true"><i /><i /><i /></span>
        </div>
      </div>
    </footer>
  );
}
