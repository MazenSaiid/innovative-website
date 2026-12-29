/* Central site configuration. Edit links and figures here. */

export const SITE = {
  name: 'Innovative Work Solutions',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://innovative-bpo.com').replace(/\/$/, ''),
  tagline: 'Passionate service, flexible solutions, lasting partnerships',
  description:
    'Innovative Work Solutions is a BPO company headquartered in Cairo, Egypt, delivering multilingual customer support, healthcare operations, back-office, sales and IT outsourcing for global clients.',
  hq: 'Nasr City, Cairo, Egypt',
};

/* Company WhatsApp number +1 (516) 965-0805. */
const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '15169650805').replace(/\D/g, '');

/* WhatsApp number as shown on the website, e.g. +1 (516) 965-0805 (empty when not set) */
export const WHATSAPP_DISPLAY =
  whatsappNumber.length === 11 && whatsappNumber.startsWith('1')
    ? `+1 (${whatsappNumber.slice(1, 4)}) ${whatsappNumber.slice(4, 7)}-${whatsappNumber.slice(7)}`
    : whatsappNumber ? `+${whatsappNumber}` : '';
/* The same number in international format for search engines (structured data), e.g. +15169650805 */
export const WHATSAPP_INTL = whatsappNumber ? `+${whatsappNumber}` : '';

export const SOCIAL = {
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || 'https://www.facebook.com/profile.php?id=61578282573110',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || 'https://www.instagram.com/innovativewsbpo/',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/company/innovative-ws/',
  whatsapp: whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Innovative Work Solutions, I would like to know more about your services.')}`
    : '',
};

/* Social sharing (Open Graph) settings for a page: shared image + the page's own address (og:url). */
export const ogFor = (url: string) => ({
  type: 'website' as const,
  siteName: SITE.name,
  locale: 'en_US',
  url,
  images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Innovative Work Solutions headquarters in Cairo' }],
});

/* Head office contact details */
export const CONTACT = {
  address: '32 El-Nozha, Al Golf, Nasr City, Cairo Governorate 11757, Egypt',
  street: '32 El-Nozha, Al Golf',
  locality: 'Nasr City',
  region: 'Cairo Governorate',
  postalCode: '11757',
  country: 'EG',
  email: 'marketing@innovativewsbpo.com',
  lat: 30.08167839050293,
  lng: 31.340087890625,
  mapsUrl: process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('32 El-Nozha, Al Golf, Nasr City, Cairo Governorate 11757, Egypt')}`,
};

/* Privacy Policy / Terms of Service settings (to be confirmed by management / legal advisor) */
export const LEGAL = {
  updated: 'December 2026',
  retentionInquiries: '24 months',
  retentionApplications: '6 months',
  governingLaw: 'the Arab Republic of Egypt',
  courts: 'the competent courts of Cairo, Egypt',
};

/* Google Analytics 4 measurement ID (e.g. G-XXXXXXX). Leave empty to disable analytics and the cookie banner. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';


export const NAV = [
  { href: '/', label: 'Our Story' },
  { href: '/our-values', label: 'Our Values' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
];

export const CONSULT_HREF = '/contact#consultation';
export const APPLY_HREF = '/careers#apply';

/* Languages: across the website we only show the count (LANGUAGE_COUNT).
   The full list (LANGUAGES) appears only in the frequently asked questions. */
export const LANGUAGE_COUNT = 9;
export const LANGUAGES = ['Arabic', 'English', 'Spanish', 'French', 'German', 'Dutch', 'Italian'];

/* "Innovative at a glance" figures */
export const GLANCE = [
  { value: 3, suffix: '', label: 'Countries', sub: 'Global Presence' },
  { value: 3, suffix: '', label: 'Sites', sub: 'Operational Locations' },
  { value: 2, suffix: 'K+', label: 'Employees', sub: 'Our People' },
  { value: LANGUAGE_COUNT, suffix: '+', label: 'Languages', sub: 'Multilingual Capabilities' },
  { value: 10, suffix: '+', label: 'Industries', sub: 'Industries We Serve' },
];

export const CERTIFICATIONS = [
  { title: 'HIPAA Compliance', sub: 'Healthcare data protection', icon: 'shield' as const },
  { title: 'ISO 27001 Certified', sub: 'Information security management', icon: 'lock' as const },
];

export const COST_EFFICIENCY = 60; // percent
