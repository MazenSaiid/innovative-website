import type { Slide } from '@/components/Carousel';

/* Our Story photo carousel (auto-advances every 3 seconds).
   Use high-resolution photos only (at least 2400 px wide, ideally 3840 px / 4K). Photos: Innovative office photo shoot, December 2026.
   To add a photo: put the file in /public/images/ and add a line below. */
/* Each photo is used in one place only across the site, so the carousel has its own set. */
export const GALLERY: Slide[] = [
  { src: '/images/innovators-wall.jpg', alt: 'Innovators working beside the wall reading Innovators make this place' },
  { src: '/images/team-together.jpg', alt: 'Team members working together under the wall quote Together we can do so much' },
  { src: '/images/innovate-wall.jpg', alt: 'Office wall reading Innovate with purpose and precision' },
];
