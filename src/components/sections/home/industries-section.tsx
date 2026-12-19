import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { industries } from '@/content/media';
import { staggerDelay } from '@/utils/motion';

/** Home "Industries We Serve": designed banner cards (their text is part of the artwork). */
export function IndustriesSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="industries-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="industries-title" title="Industries We Serve" />
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {industries.map((industry, index) => (
            <Reveal as="li" key={industry.src} from="bottom" delay={staggerDelay(index)}>
              <MediaFrame
                image={industry}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="aspect-industry rounded-card shadow-card transition duration-base ease-standard hover:-translate-y-1 hover:shadow-raised"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
