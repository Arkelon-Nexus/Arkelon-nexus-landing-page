import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { heroMedia } from '@/content/media';

import { PageHero } from '../shared/page-hero';

export function HomeHeroSection() {
  return (
    <PageHero
      title={siteConfig.tagline}
      image={heroMedia.home}
      size="home"
      scrollCueHref="#who-we-are"
    >
      <Reveal from="left" delay={0.55} amount={0}>
        <p className="mt-6 text-title-large font-medium italic text-accent-warm lg:mt-10">
          ... Innovation Without Boundaries
        </p>
      </Reveal>
      <Reveal from="bottom" delay={0.75} amount={0}>
        <ButtonLink href={routes.contact} variant="strong" className="mt-6 lg:mt-8">
          Contact Us
        </ButtonLink>
      </Reveal>
    </PageHero>
  );
}
