import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import { aboutIntroParagraphs } from '@/content/company';

/** "Who We Are": short, left-aligned introduction (the MD's message follows directly). */
export function AboutIntroSection() {
  return (
    <Section spacing="lg" aria-labelledby="about-intro-title">
      <Container>
        <SectionHeading id="about-intro-title" title="Who We Are" animated={false} />
        <div className="mt-8 max-w-container-narrow space-y-5 text-body-large text-body lg:mt-10">
          {aboutIntroParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <AppLink
          href={routes.services}
          className="mt-8 inline-flex items-center gap-2 rounded-control text-title-medium font-semibold text-primary underline-offset-4 hover:underline"
        >
          Explore Our Services
          <ArrowRight aria-hidden="true" className="size-5" />
        </AppLink>
      </Container>
    </Section>
  );
}
