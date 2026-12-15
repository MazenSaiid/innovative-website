import { SOCIAL, WHATSAPP_FALLBACK } from '@/lib/site';
import { SocialIcon } from './Icon';

/* Facebook, Instagram, LinkedIn and WhatsApp. Links that are not configured yet are hidden
   (LinkedIn URL and WhatsApp number come from environment variables). */
export default function SocialLinks({ className = 'soc' }: { className?: string }) {
  const items = [
    { key: 'whatsapp' as const, href: SOCIAL.whatsapp || WHATSAPP_FALLBACK, label: 'Chat with us on WhatsApp' },
    { key: 'facebook' as const, href: SOCIAL.facebook, label: 'Innovative Work Solutions on Facebook' },
    { key: 'instagram' as const, href: SOCIAL.instagram, label: 'Innovative Work Solutions on Instagram' },
    { key: 'linkedin' as const, href: SOCIAL.linkedin, label: 'Innovative Work Solutions on LinkedIn' },
  ].filter((i) => i.href);
  return (
    <ul className={className}>
      {items.map((i) => (
        <li key={i.key}>
          <a
            href={i.href}
            {...(i.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            aria-label={i.label}
            className={`soc-${i.key}`}
          >
            <SocialIcon name={i.key} />
          </a>
        </li>
      ))}
    </ul>
  );
}
