import { clsx } from 'clsx';

import { contactDetails } from '@/config/contact';
import { siteConfig } from '@/config/site';
import { buildGoogleMapsEmbedUrl } from '@/utils/maps';

interface LocationMapProps {
  className?: string;
}

/** Interactive Google Map of the office. Lazy-loaded so it costs nothing until scrolled to. */
export function LocationMap({ className }: LocationMapProps) {
  return (
    <iframe
      title={`Map showing the ${siteConfig.name} office in Ikeja, Lagos`}
      src={buildGoogleMapsEmbedUrl(contactDetails.address.mapQuery)}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className={clsx('block h-96 w-full border-0 md:h-map', className)}
    />
  );
}
