import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { homeIntroParagraphs } from '@/content/company';
import { sectionMedia } from '@/content/media';

import { Prose } from '../shared/prose';

export function WhoWeAreSection() {
  return (
    <Section id="who-we-are" tone="subtle" spacing="lg" aria-labelledby="who-we-are-title">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left">
          <SectionHeading id="who-we-are-title" title="Who Are We?" />
          <Prose paragraphs={homeIntroParagraphs} className="mt-8 lg:mt-12" />
        </Reveal>
        <Reveal from="zoom" delay={0.15}>
          <div className="rounded-card bg-surface p-6 shadow-card transition-shadow duration-base hover:shadow-raised lg:p-10">
            <MediaFrame
              image={sectionMedia.homeLogoCard}
              sizes="(min-width: 1024px) 480px, 90vw"
              fit="contain"
              className="aspect-logo-card"
            />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
