import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { coreValues, coreValuesAcronym } from '@/content/company';

export function CoreValuesSection() {
  return (
    <Section tone="subtle" spacing="lg" aria-labelledby="core-values-title">
      <Container>
        <SectionHeading id="core-values-title" title="Core Values" align="center" />
        <Reveal from="zoom" delay={0.1}>
          <p className="mt-8 text-center text-display-small text-accent md:text-display-medium lg:text-display-large">
            {coreValuesAcronym}
          </p>
        </Reveal>

        {/* 4 + 3 centred rows on desktop, as in the design; cards rise in letter by letter. */}
        <ul className="mt-12 flex flex-wrap justify-center gap-6 lg:gap-x-12 lg:gap-y-16">
          {coreValues.map((value, index) => (
            <Reveal
              as="li"
              key={value.title}
              from="bottom"
              delay={index * 0.08}
              className="w-full sm:w-64 lg:w-56"
            >
              <TiltCard className="h-full" maxTilt={10}>
                <div className="group h-full rounded-card bg-surface-tint p-6 text-center shadow-card transition duration-base ease-standard hover:-translate-y-2 hover:bg-surface hover:shadow-raised">
                  <span
                    aria-hidden="true"
                    className="block text-display-large font-bold text-accent transition-transform duration-base ease-standard group-hover:scale-110"
                  >
                    {value.letter}
                  </span>
                  <h3 className="mt-3 text-title-small font-bold text-accent-green">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-body-small text-body">{value.description}</p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
