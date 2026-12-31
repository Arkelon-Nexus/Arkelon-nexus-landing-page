import { ArrowRight, Handshake, HardHat, Ruler, ShieldCheck, type LucideIcon } from 'lucide-react';

import { Reveal } from '@/components/motion/reveal';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { contactTopicHref } from '@/config/navigation';

interface AssuranceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const assuranceItems: readonly AssuranceItem[] = [
  {
    title: 'Technical Excellence',
    description: 'Professional methodologies and project-specific accuracy requirements.',
    icon: Ruler,
  },
  {
    title: 'Quality Assurance',
    description: 'Data validation, quality control and documented deliverables.',
    icon: ShieldCheck,
  },
  {
    title: 'Health, Safety & Environment',
    description: 'Responsible and safety-conscious project operations.',
    icon: HardHat,
  },
  {
    title: 'Technology Partnerships',
    description: 'Access to relevant precision technology and specialist expertise.',
    icon: Handshake,
  },
];

/** Procurement / tender readiness: four assurance cards and a capability-statement request. */
export function CapabilityAssuranceSection() {
  return (
    <Section spacing="lg" aria-labelledby="capability-assurance-title" className="pt-0 lg:pt-0">
      <Container>
        <Reveal from="left">
          <h2
            id="capability-assurance-title"
            className="mb-6 text-headline-small font-bold uppercase text-heading-navy lg:mb-8"
          >
            Corporate Capability &amp; Project Assurance
          </h2>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-6">
          {assuranceItems.map(({ title, description, icon: Icon }, index) => (
            <Reveal
              as="li"
              key={title}
              from="bottom"
              delay={index * 0.08}
              className="rounded-card border border-border bg-surface p-6 shadow-card lg:p-8"
            >
              <Icon aria-hidden="true" className="size-7 text-heading-navy" strokeWidth={1.75} />
              <h3 className="mt-4 text-title-large font-bold text-heading">{title}</h3>
              <p className="mt-2 text-body-large text-body">{description}</p>
            </Reveal>
          ))}
        </ul>

        <Reveal from="bottom" className="mt-4 lg:mt-6">
          <AppLink
            href={contactTopicHref('capability')}
            className="group block rounded-card bg-surface-table px-6 py-8 text-center text-heading-inverse transition-colors duration-fast hover:bg-primary lg:py-10"
          >
            {/* font-bold repeated at lg: the headline-small size token resets the weight. */}
            <span className="inline-flex items-center gap-2 text-title-large font-bold lg:text-headline-small lg:font-bold">
              Request Our Corporate Capability Statement
              <ArrowRight
                aria-hidden="true"
                className="hidden size-5 shrink-0 transition-transform duration-fast group-hover:translate-x-1 sm:block"
              />
            </span>
            <span className="mt-3 block text-body-large">
              For tenders, institutional procurement and strategic partnerships.
            </span>
          </AppLink>
        </Reveal>
      </Container>
    </Section>
  );
}
