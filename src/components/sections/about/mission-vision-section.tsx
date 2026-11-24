import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { mission, vision } from '@/content/company';
import { alternatingSide } from '@/utils/motion';

const statements = [
  { id: 'our-mission', title: 'Our Mission', text: mission },
  { id: 'our-vision', title: 'Our Vision', text: vision },
] as const;

export function MissionVisionSection() {
  return (
    <Section spacing="md">
      <Container className="grid gap-16 md:grid-cols-2 md:gap-10 lg:gap-24">
        {statements.map((statement, index) => (
          <Reveal key={statement.id} from={alternatingSide(index)} delay={index * 0.1}>
            <article aria-labelledby={statement.id}>
              <SectionHeading id={statement.id} title={statement.title} align="center" />
              <p className="mt-10 flex min-h-56 items-center justify-center rounded-bl-leaf rounded-tr-leaf bg-secondary p-8 text-center text-body-large text-body shadow-card transition duration-base ease-standard hover:-translate-y-1 hover:shadow-raised lg:p-10">
                {statement.text}
              </p>
            </article>
          </Reveal>
        ))}
      </Container>
    </Section>
  );
}
