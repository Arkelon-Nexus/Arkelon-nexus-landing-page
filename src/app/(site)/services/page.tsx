import { HowWeWorkSection } from '@/components/sections/services/how-we-work-section';
import { IndustryLinksSection } from '@/components/sections/services/industry-links-section';
import { ServiceListSection } from '@/components/sections/services/service-list-section';
import { ServiceNavigatorSection } from '@/components/sections/services/service-navigator-section';
import { ServicesCtaSection } from '@/components/sections/services/services-cta-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Surveying & Geospatial Services in Nigeria',
  description:
    'Explore Arkelon Nexus surveying, mapping, GIS, hydrography, engineering survey support, precision agriculture, equipment, consultancy and training.',
  path: routes.services,
});

export default function ServicesPage() {
  return (
    <>
      <PageHero title="Our Services" image={heroMedia.services} size="short">
        <p className="mt-4 max-w-xl text-title-large font-medium text-heading-inverse md:text-headline-small">
          Precision-led solutions. Built around your goals.
        </p>
        <p className="mt-4 max-w-2xl text-body-large text-body-inverse">
          From land and water surveys to spatial intelligence, precision agriculture, equipment and
          training, we bring professional expertise and geospatial technology together to help you
          move projects forward with confidence.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={routes.projectEnquiry} variant="inverse" size="lg">
            Discuss Your Project
          </ButtonLink>
          <AppLink
            href="#service-navigation"
            className="rounded-control text-body-large font-medium text-heading-inverse underline underline-offset-4 hover:no-underline"
          >
            Explore Our Services
          </AppLink>
        </div>
      </PageHero>
      <ServiceNavigatorSection />
      <ServiceListSection />
      <HowWeWorkSection />
      <IndustryLinksSection />
      <ServicesCtaSection />
    </>
  );
}
