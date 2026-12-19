import { AboutIntroSection } from '@/components/sections/about/about-intro-section';
import { CoreValuesSection } from '@/components/sections/about/core-values-section';
import { MissionVisionSection } from '@/components/sections/about/mission-vision-section';
import { TeamSection } from '@/components/sections/about/team-section';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'About Us',
  description:
    'Who we are, our mission and vision, the P.R.E.C.I.S.E. values that guide our work, and the team behind Arkelon Nexus Limited.',
  path: routes.about,
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Us" image={heroMedia.about} />
      <AboutIntroSection />
      <MissionVisionSection />
      <CoreValuesSection />
      <TeamSection />
      <CtaSection />
    </>
  );
}
