import { ImageReveal } from '@/components/motion/image-reveal';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { aboutIntroParagraphs } from '@/content/company';
import { sectionMedia } from '@/content/media';

import { Prose } from '../shared/prose';

export function AboutIntroSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="about-intro-title">
      <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal from="left">
          <SectionHeading id="about-intro-title" title="Who Are We?" />
          <Prose paragraphs={aboutIntroParagraphs} className="mt-8 lg:mt-12" />
        </Reveal>
        <ImageReveal from="right" delay={0.1} className="lg:mt-24">
          <MediaFrame
            image={sectionMedia.aboutPoster}
            sizes="(min-width: 1024px) 520px, 90vw"
            className="mx-auto aspect-poster w-full max-w-md shadow-raised lg:max-w-none"
          />
        </ImageReveal>
      </Container>
    </Section>
  );
}
