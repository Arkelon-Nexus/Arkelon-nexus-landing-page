import { ArrowRight } from 'lucide-react';

import { Reveal } from '@/components/motion/reveal';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { industryHref } from '@/config/navigation';
import { findIndustry, homeIndustryOrder } from '@/content/industries';
import { staggerDelay } from '@/utils/motion';

const homeIndustries = homeIndustryOrder
  .map((slug) => findIndustry(slug))
  .filter((industry) => industry !== undefined);

/**
 * Home "Industries We Serve": designed banner cards (their headline is part of the
 * artwork), each linking to its industry page with a one-line summary.
 */
export function IndustriesSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="industries-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="industries-title" title="Industries We Serve" />
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {homeIndustries.map((industry, index) => (
            <Reveal as="li" key={industry.slug} from="bottom" delay={staggerDelay(index)}>
              <AppLink
                href={industryHref(industry.slug)}
                aria-label={`Explore ${industry.title} Solutions`}
                className="group flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card transition duration-base ease-standard hover:-translate-y-1 hover:shadow-raised"
              >
                <MediaFrame
                  image={industry.cardImage}
                  decorative
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                  className="aspect-industry w-full"
                />
                <span className="flex flex-1 flex-col gap-3 p-5">
                  <span className="text-body-large text-body">{industry.cardText}</span>
                  <span className="mt-auto inline-flex items-center gap-1.5 font-medium text-primary group-hover:underline">
                    Explore Solutions
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 transition-transform duration-fast group-hover:translate-x-1"
                    />
                  </span>
                </span>
              </AppLink>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
