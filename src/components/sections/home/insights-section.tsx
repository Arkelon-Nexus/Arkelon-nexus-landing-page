import { Reveal, type RevealFrom } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { insights } from '@/content/media';

import { LinkedMediaItem } from '../shared/linked-media-item';

// Outer flyers slide in from their own side; the middle one rises.
const entrances: readonly RevealFrom[] = ['left', 'bottom', 'right'];

export function InsightsSection() {
  return (
    <Section spacing="sm" aria-labelledby="insights-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="insights-title" title="News, Insights & Innovations" />
        </Reveal>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {insights.map((insight, index) => (
            <Reveal
              as="li"
              key={insight.slug}
              from={entrances[index % entrances.length]}
              delay={index * 0.1}
            >
              <LinkedMediaItem
                item={insight}
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                className="aspect-square"
              />
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
