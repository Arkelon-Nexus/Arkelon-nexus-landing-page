import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { routes } from '@/config/navigation';

/** "Let's Build Something Extraordinary Together." closing call to action. */
export function CtaSection() {
  return (
    <section aria-labelledby="cta-title" className="py-section lg:py-section-lg">
      <Container className="text-center">
        <Reveal from="bottom">
          <h2 id="cta-title" className="text-headline-medium text-heading md:text-display-small">
            Let&apos;s Build Something Extraordinary Together.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-body-large text-body">
            Whether you are planning a project, seeking advanced geospatial equipment or exploring
            strategic collaboration, our team is ready to help you move forward with confidence.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href={routes.projectEnquiry} variant="strong" size="lg">
              Discuss your Project
            </ButtonLink>
            <ButtonLink
              href={routes.contact}
              variant="ghost"
              size="lg"
              className="border border-border-strong"
            >
              Talk to Our Experts
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
