import type { Metadata } from 'next';

import { SiteChrome } from '@/components/layout/site-chrome';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false },
};

/** Global 404; rendered outside the route groups, so it brings its own site chrome. */
export default function NotFound() {
  return (
    <SiteChrome>
      <Section spacing="lg" aria-labelledby="not-found-title">
        <Container>
          <SectionHeading
            as="h1"
            id="not-found-title"
            title="Page not found"
            description="The page you are looking for does not exist or has been moved."
          />
          <ButtonLink href="/" className="mt-8">
            Back to home
          </ButtonLink>
        </Container>
      </Section>
    </SiteChrome>
  );
}
