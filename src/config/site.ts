import { getSiteUrl } from '@/lib/env';
import type { SiteConfig } from '@/types/site';

export const siteConfig: SiteConfig = {
  name: 'Arkelon Nexus Limited',
  // As printed on the logo.
  rcNumber: '7062087',
  tagline: 'Precision Without Limits',
  // Search-result wording approved by the client.
  description:
    'Professional surveying, GIS, hydrographic mapping, precision agriculture and advanced geospatial equipment. Exclusive authorised distributor of SingularXYZ in Nigeria.',
  homeTitle: 'Arkelon Nexus Limited | Surveying, Geospatial & Precision Technology Solutions',
  shareImage: {
    src: '/og/arkelon-nexus-og.jpg',
    alt: 'Arkelon Nexus Limited: Surveying, Geospatial & Precision Technology Solutions',
    width: 1200,
    height: 630,
  },
  url: getSiteUrl(),
  locale: 'en_NG',
};
