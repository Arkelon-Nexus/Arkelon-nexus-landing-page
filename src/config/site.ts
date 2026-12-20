import { getSiteUrl } from '@/lib/env';
import type { SiteConfig } from '@/types/site';

export const siteConfig: SiteConfig = {
  name: 'Arkelon Nexus Limited',
  /** CAC registration number, shown under the footer logo. */
  rcNumber: '7062087',
  tagline: 'Precision Without Limits',
  // Condensed from the customer's own "Who Are We?" copy.
  description:
    'Nigerian geospatial technology and solutions company: surveying and mapping, GIS, hydrographic surveying, precision agriculture, GNSS positioning, equipment supply and training.',
  url: getSiteUrl(),
  locale: 'en_NG',
};
