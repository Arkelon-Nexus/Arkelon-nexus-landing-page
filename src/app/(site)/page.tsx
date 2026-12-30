import { HomeHeroSection } from '@/components/sections/home/home-hero-section';
import { IndustriesSection } from '@/components/sections/home/industries-section';
import { InsightsSection } from '@/components/sections/home/insights-section';
import { ServicesGridSection } from '@/components/sections/home/services-grid-section';
import { WhoWeAreSection } from '@/components/sections/home/who-we-are-section';
import { WorkShowcaseSection } from '@/components/sections/home/work-showcase-section';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { DistributorBanner } from '@/components/sections/shared/distributor-banner';
import { routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: siteConfig.homeTitle,
  absoluteTitle: true,
  path: routes.home,
});

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <DistributorBanner catalogueHref={routes.products} />
      <WhoWeAreSection />
      <ServicesGridSection />
      <IndustriesSection />
      <WorkShowcaseSection />
      <InsightsSection />
      <CtaSection />
    </>
  );
}
