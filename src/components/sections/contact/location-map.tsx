'use client';

import { clsx } from 'clsx';
import { MapPin } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { contactDetails } from '@/config/contact';
import { siteConfig } from '@/config/site';
import { saveConsent, useConsent } from '@/lib/consent';
import { buildGoogleMapsEmbedUrl, buildGoogleMapsLink } from '@/utils/maps';

interface LocationMapProps {
  className?: string;
}

/**
 * Interactive Google Map of the office. Google may set cookies, so the map loads only
 * once the visitor allows embedded maps (here or in Cookie Settings); until then a
 * placeholder offers to load it or open Google Maps in a new tab.
 */
export function LocationMap({ className }: LocationMapProps) {
  const { maps } = useConsent();
  const boxClassName = clsx('block h-96 w-full border-0 md:h-map', className);

  if (maps) {
    return (
      <iframe
        title={`Map showing the ${siteConfig.name} office in Ikeja, Lagos`}
        src={buildGoogleMapsEmbedUrl(contactDetails.address.mapQuery)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className={boxClassName}
      />
    );
  }

  return (
    <div
      className={clsx(
        boxClassName,
        'flex flex-col items-center justify-center gap-4 bg-background-subtle px-6 text-center',
      )}
    >
      <MapPin aria-hidden="true" className="size-10 text-primary" />
      <p className="max-w-md text-body-medium text-body">
        {contactDetails.address.lines.join(' ')}
      </p>
      <p className="max-w-md text-body-small text-body">
        The map is provided by Google, which may set cookies when it loads.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Button variant="strong" size="sm" onClick={() => saveConsent({ maps: true })}>
          Load map
        </Button>
        <a
          href={buildGoogleMapsLink(contactDetails.address.mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 items-center rounded-control border border-border-strong px-4 text-label-large text-heading hover:bg-secondary"
        >
          Open in Google Maps
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
