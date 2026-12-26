import { Eye, Target } from 'lucide-react';

import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { mission, vision } from '@/content/company';

const statements = [
  { id: 'our-vision', title: 'Our Vision', text: vision, Icon: Eye },
  { id: 'our-mission', title: 'Our Mission', text: mission, Icon: Target },
] as const;

/** Vision and Mission as two balanced cards. */
export function MissionVisionSection() {
  return (
    <Section tone="subtle" spacing="md" aria-label="Our vision and mission">
      <Container className="grid gap-6 md:grid-cols-2 lg:gap-10">
        {statements.map(({ id, title, text, Icon }) => (
          <article
            key={id}
            aria-labelledby={id}
            className="rounded-card border-t-4 border-primary bg-surface p-8 shadow-card lg:p-10"
          >
            <div className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h2 id={id} className="text-headline-small text-heading-navy md:text-headline-medium">
                {title}
              </h2>
            </div>
            <p className="mt-6 text-body-large text-body">{text}</p>
          </article>
        ))}
      </Container>
    </Section>
  );
}
