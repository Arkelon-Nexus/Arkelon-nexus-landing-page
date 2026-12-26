import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { routes } from '@/config/navigation';

/** Compact deep-blue closing call to action for the About page. */
export function AboutCtaSection() {
  return (
    <section aria-labelledby="about-cta-title" className="py-section-sm lg:py-section">
      <Container>
        <div
          data-surface="inverse"
          className="rounded-card bg-brand-band px-6 py-12 text-center text-body-inverse md:px-12 lg:py-16"
        >
          <h2
            id="about-cta-title"
            className="text-headline-medium text-heading-inverse md:text-display-small"
          >
            Let&apos;s Turn Your Vision into Precise Solutions.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-body-large">
            Whether you are planning a project, seeking geospatial equipment, or exploring strategic
            collaboration, let&apos;s discuss your requirements and identify the best approach.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={routes.projectEnquiry} variant="inverse" size="lg">
              Discuss Your Project
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="outline-inverse" size="lg">
              Talk to Our Experts
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
