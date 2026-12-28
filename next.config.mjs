/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // The emails embed the logo from /public, so include it with the form API functions when deployed.
  outputFileTracingIncludes: { '/api/*': ['./public/images/logo-horizontal-white.png'] },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920, 2560, 3840],
    qualities: [75, 90],
  },
  // Old WordPress URLs -> new pages (301), so existing Google rankings and links are kept.
  async redirects() {
    const map = [
      ['/about-us', '/'],
      ['/service-2', '/services'],
      ['/inbound-customer-support', '/services/customer-support'],
      ['/multilingual-support', '/services/customer-support'],
      ['/outbound-telemarketing', '/services/sales-business-support'],
      ['/technical-support-and-it-services', '/services/business-solutions-it'],
      ['/back-office-solutions', '/services/back-office'],
      ['/remote-assistance', '/services/back-office'],
      ['/healthcare-and-pharmaceutical-support', '/services/healthcare'],
      ['/medical-support', '/services/healthcare'],
      ['/virtual-scribe', '/services/healthcare'],
      ['/contact-us', '/contact'],
      ['/contact-us-usa', '/contact'],
      ['/contact-us-india', '/contact'],
      ['/blog', '/'],
      ['/our-story', '/'],
      ['/privacy-policy-2', '/privacy-policy'],
    ];
    return map.flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      { source: `${source}/`, destination, permanent: true },
    ]);
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          // Review/preview deployments (PREVIEW_NOINDEX=1) are kept out of Google.
          ...(process.env.PREVIEW_NOINDEX === '1' ? [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] : []),
        ],
      },
    ];
  },
};

export default nextConfig;
