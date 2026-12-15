import { SOCIAL, WHATSAPP_FALLBACK } from '@/lib/site';
import { SocialIcon } from './Icon';

/* Floating WhatsApp button, visible on every page and device. */
export default function WhatsAppFab() {
  const href = SOCIAL.whatsapp || WHATSAPP_FALLBACK;
  return (
    <a
      href={href}
      className="wa-fab"
      aria-label="Chat with us on WhatsApp"
      {...(SOCIAL.whatsapp ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <SocialIcon name="whatsapp" />
      <span className="wa-tip">Chat with us</span>
    </a>
  );
}
