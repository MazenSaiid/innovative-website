import type { Slide } from '@/components/Carousel';

/* Our Story photo carousel (auto-advances every 3 seconds).
   Use high-resolution photos only (at least 2400 px wide, ideally 3840 px / 4K).
   To add a photo: put the file in /public/images/ and add a line below. */
export const GALLERY: Slide[] = [
  { src: '/images/building.jpg', alt: 'Innovative Work Solutions headquarters in Heliopolis, Cairo', caption: 'Our headquarters in Cairo, Egypt' },
  { src: '/images/team-floor.jpg', alt: 'Customer support team working with headsets in a modern office', caption: 'Multilingual teams, one hub' },
  { src: '/images/team-agent.jpg', alt: 'Customer support specialist with a headset at her desk', caption: 'People are our strength' },
  { src: '/images/team-desk.jpg', alt: 'Customer support specialists working with headsets', caption: 'Passionate service, every day' },
];
