import { Award, Cpu, Globe2, Headset, Layers, ShieldCheck } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { whyChooseUs } from '@/content/company';

const icons = [Award, Cpu, Layers, Globe2, Headset, ShieldCheck] as const;

/** "Why Choose Arkelon Nexus?": six practical differentiators. */
export function WhyChooseSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="why-choose-title">
      <Container>
        <SectionHeading id="why-choose-title" title="Why Choose Arkelon Nexus?" animated={false} />
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {whyChooseUs.map((item, index) => {
            const Icon = icons[index] ?? Award;
            return (
              <li key={item.title} className="rounded-card bg-surface p-6 shadow-card">
                <Icon aria-hidden="true" className="size-8 text-primary" />
                <h3 className="mt-4 text-title-large font-semibold text-heading-navy">
                  {item.title}
                </h3>
                <p className="mt-2 text-body-large text-body">{item.text}</p>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
