import { ServiceListSection } from '@/components/sections/services/service-list-section';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Our Services',
  description:
    'Surveying and mapping, GIS and spatial intelligence, hydrographic surveying, engineering and construction support, precision agriculture, GNSS, geospatial consultancy, equipment supply and training.',
  path: routes.services,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" image={heroMedia.services} />
      <ServiceListSection />
      <CtaSection />
    </>
  );
}
