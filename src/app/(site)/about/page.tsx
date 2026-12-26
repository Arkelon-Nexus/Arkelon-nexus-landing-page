import { AboutCtaSection } from '@/components/sections/about/about-cta-section';
import { AboutIntroSection } from '@/components/sections/about/about-intro-section';
import { CoreValuesSection } from '@/components/sections/about/core-values-section';
import { MdMessageSection } from '@/components/sections/about/md-message-section';
import { MissionVisionSection } from '@/components/sections/about/mission-vision-section';
import { PartnershipSection } from '@/components/sections/about/partnership-section';
import { TeamSection } from '@/components/sections/about/team-section';
import { ValuePropositionSection } from '@/components/sections/about/value-proposition-section';
import { WhyChooseSection } from '@/components/sections/about/why-choose-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'About Arkelon Nexus Limited | Geospatial Technology & Surveying',
  absoluteTitle: true,
  description:
    'Meet Arkelon Nexus Limited, a Nigerian geospatial technology company offering surveying, mapping, consultancy, precision agriculture, equipment and training.',
  path: routes.about,
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" image={heroMedia.about} size="short">
        <p className="mt-4 text-title-large font-medium text-heading-inverse md:text-headline-small">
          Precision Without Limits.
        </p>
        <p className="mt-4 max-w-2xl text-body-large text-body-inverse">
          Connecting professional expertise and geospatial technology to support better decisions,
          stronger projects and sustainable development.
        </p>
      </PageHero>
      <AboutIntroSection />
      <MdMessageSection />
      <ValuePropositionSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <WhyChooseSection />
      <PartnershipSection />
      <TeamSection />
      <AboutCtaSection />
    </>
  );
}
