import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { routes } from '@/config/navigation';

/** Closing call to action on the blog. */
export function BlogCtaSection() {
  return (
    <section
      aria-labelledby="blog-cta-title"
      className="bg-background-subtle py-section lg:py-section-lg"
    >
      <Container className="flex flex-wrap items-center justify-between gap-8">
        <Reveal from="left">
          <h2 id="blog-cta-title" className="text-headline-large lg:text-display-small">
            Put insight into practice.
          </h2>
          <p className="mt-4 text-body-large text-muted">
            Discuss your survey, equipment or training needs with our team.
          </p>
        </Reveal>
        <Reveal from="right">
          <ButtonLink href={routes.contact} size="lg" className="rounded-none">
            Contact Us
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
