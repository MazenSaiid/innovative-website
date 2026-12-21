import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppFab from '@/components/WhatsAppFab';
import Analytics from '@/components/Analytics';
import JsonLd from '@/components/JsonLd';
import { SITE, SOCIAL, CONTACT } from '@/lib/site';
import { SERVICES } from '@/lib/services';

/* One font for the whole website: Readex Pro (variable weight 160–700), self-hosted. */
const readex = localFont({
  src: './fonts/ReadexPro-Variable.woff2',
  weight: '160 700',
  display: 'swap',
  variable: '--font',
  fallback: ['Segoe UI', 'Roboto', 'Arial', 'sans-serif'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: 'Innovative Work Solutions | BPO Company in Egypt',
    template: '%s | Innovative',
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    'BPO company Egypt', 'outsourcing company Egypt', 'call center outsourcing', 'customer support outsourcing',
    'multilingual call center', 'healthcare BPO', 'medical scribe services', 'back office outsourcing',
    'outbound telemarketing', 'lead generation outsourcing', 'IT outsourcing Egypt', 'nearshore outsourcing',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    locale: 'en_US',
    images: [{ url: '/images/og.jpg', width: 1200, height: 630, alt: 'Innovative Work Solutions headquarters in Cairo' }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/images/mark.png', apple: '/images/mark.png' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: '#001c44',
  width: 'device-width',
  initialScale: 1,
};

const org = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  '@id': `${SITE.url}/#organization`,
  image: `${SITE.url}/images/og.jpg`,
  name: SITE.name,
  alternateName: ['Innovative BPO', 'Innovative'],
  url: SITE.url,
  logo: `${SITE.url}/images/logo-horizontal.png`,
  slogan: SITE.tagline,
  description: SITE.description,
  address: { '@type': 'PostalAddress', streetAddress: CONTACT.street, addressLocality: CONTACT.locality, addressRegion: CONTACT.region, postalCode: CONTACT.postalCode, addressCountry: CONTACT.country },
  geo: { '@type': 'GeoCoordinates', latitude: CONTACT.lat, longitude: CONTACT.lng },
  ...(CONTACT.mapsUrl ? { hasMap: CONTACT.mapsUrl } : {}),
  telephone: CONTACT.phoneIntl,
  email: CONTACT.email,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: CONTACT.phoneIntl, email: CONTACT.email, availableLanguage: ['Arabic', 'English'] }],
  areaServed: ['Worldwide'],
  knowsLanguage: ['ar', 'en', 'es', 'fr', 'de', 'nl', 'it'],
  sameAs: [SOCIAL.facebook, SOCIAL.instagram, SOCIAL.linkedin].filter(Boolean),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Outsourcing services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE.url}/services/${s.slug}` },
    })),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={readex.variable}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
        <Analytics />
        <JsonLd data={org} />
      </body>
    </html>
  );
}
