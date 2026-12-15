import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';
import { SERVICES } from '@/lib/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const pages: [string, number, MetadataRoute.Sitemap[number]['changeFrequency']][] = [
    ['/', 1, 'monthly'],
    ['/services', 0.9, 'monthly'],
    ['/our-values', 0.6, 'yearly'],
    ['/careers', 0.7, 'weekly'],
    ['/contact', 0.8, 'yearly'],
    ['/privacy-policy', 0.3, 'yearly'],
    ['/terms-of-service', 0.3, 'yearly'],
  ];
  return [
    ...pages.map(([p, priority, changeFrequency]) => ({ url: `${SITE.url}${p}`, lastModified: now, changeFrequency, priority })),
    ...SERVICES.map((s) => ({ url: `${SITE.url}/services/${s.slug}`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.8 })),
  ];
}
