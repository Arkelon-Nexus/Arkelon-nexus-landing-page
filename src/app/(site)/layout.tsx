import { type ReactNode } from 'react';

import { SiteChrome } from '@/components/layout/site-chrome';
import { OrganizationJsonLd } from '@/components/seo/organization-json-ld';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <OrganizationJsonLd />
      <SiteChrome>{children}</SiteChrome>
    </>
  );
}
