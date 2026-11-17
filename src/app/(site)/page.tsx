import { BlogSection } from '@/components/sections/home/blog-section';
import { HomeHeroSection } from '@/components/sections/home/home-hero-section';
import { InsightsSection } from '@/components/sections/home/insights-section';
import { PartnersSection } from '@/components/sections/home/partners-section';
import { ServicesGridSection } from '@/components/sections/home/services-grid-section';
import { WhoWeAreSection } from '@/components/sections/home/who-we-are-section';
import { WorkShowcaseSection } from '@/components/sections/home/work-showcase-section';
import { routes } from '@/config/navigation';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({ path: routes.home });

// Safety net; publishing in the admin refreshes the page immediately.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <HomeHeroSection />
      <WhoWeAreSection />
      <ServicesGridSection />
      <WorkShowcaseSection />
      <InsightsSection />
      <BlogSection />
      <PartnersSection />
    </>
  );
}
