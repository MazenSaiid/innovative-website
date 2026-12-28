import { SOCIAL } from '@/lib/site';
import { SocialIcon } from './Icon';

/* Floating WhatsApp button, visible on every page and device. */
export default function WhatsAppFab() {
  return (
    <a
      href={SOCIAL.whatsapp}
      className="wa-fab"
      aria-label="Chat with us on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
    >
      <SocialIcon name="whatsapp" />
      <span className="wa-tip">Chat with us</span>
    </a>
  );
}
