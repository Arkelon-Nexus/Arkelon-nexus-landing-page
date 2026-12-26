import { ClipboardList, LifeBuoy, MessagesSquare, Target } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';

const steps = [
  {
    title: 'Understand',
    text: 'We discuss your objectives, site conditions, required outputs and operational needs.',
    Icon: MessagesSquare,
  },
  {
    title: 'Plan',
    text: 'We recommend a fit-for-purpose methodology, technology and agreed scope.',
    Icon: ClipboardList,
  },
  {
    title: 'Deliver',
    text: 'We coordinate execution, apply relevant quality checks and communicate progress.',
    Icon: Target,
  },
  {
    title: 'Support',
    text: 'We provide agreed deliverables, guidance, training or technical support as required.',
    Icon: LifeBuoy,
  },
] as const;

/** Compact four-step strip describing the client journey. */
export function HowWeWorkSection() {
  return (
    <Section tone="subtle" spacing="md" aria-labelledby="how-we-work-title">
      <Container>
        <SectionHeading
          animated={false}
          id="how-we-work-title"
          title="How We Work"
          description="From your first enquiry to final delivery, we focus on clear requirements, appropriate technology, professional execution and practical support."
        />
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ title, text, Icon }, index) => (
            <li key={title} className="rounded-card bg-surface p-6 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="text-title-large text-heading">
                  <span className="mr-2 text-primary">{String(index + 1).padStart(2, '0')}</span>
                  {title}
                </h3>
              </div>
              <p className="mt-4 text-body-large text-body">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
