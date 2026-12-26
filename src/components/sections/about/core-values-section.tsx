import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { coreValues, coreValuesAcronym } from '@/content/company';

/** P.R.E.C.I.S.E. core values: four cards then three, centred; always visible. */
export function CoreValuesSection() {
  return (
    <Section spacing="lg" aria-labelledby="core-values-title">
      <Container>
        <SectionHeading
          id="core-values-title"
          title="Core Values"
          align="center"
          animated={false}
        />
        <p className="mt-8 text-center text-display-small text-accent md:text-display-medium lg:text-display-large">
          {coreValuesAcronym}
        </p>

        <ul className="mt-12 flex flex-wrap justify-center gap-6">
          {coreValues.map((value) => (
            <li
              key={value.title}
              className="w-full rounded-card bg-surface-tint p-6 text-center shadow-card sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]"
            >
              <span aria-hidden="true" className="block text-display-medium font-bold text-accent">
                {value.letter}
              </span>
              <h3 className="mt-2 text-title-large font-bold text-heading-navy">{value.title}</h3>
              <p className="mt-3 text-body-medium text-body">{value.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
