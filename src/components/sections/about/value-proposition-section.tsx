import { Crosshair, Cpu, TrendingUp } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { valueProposition } from '@/content/company';

const icons = [Crosshair, Cpu, TrendingUp] as const;

/** Compact "Our Value Proposition": statement plus three pillars. */
export function ValuePropositionSection() {
  return (
    <Section spacing="md" aria-labelledby="value-proposition-title">
      <Container>
        <SectionHeading
          id="value-proposition-title"
          title={valueProposition.title}
          description={valueProposition.text}
          animated={false}
        />
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {valueProposition.pillars.map((pillar, index) => {
            const Icon = icons[index] ?? Crosshair;
            return (
              <li key={pillar.title} className="flex gap-4 rounded-card border border-border p-6">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <div>
                  <h3 className="text-title-large font-semibold text-heading-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-body-large text-body">{pillar.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
