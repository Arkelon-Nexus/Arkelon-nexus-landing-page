import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { industryHref } from '@/config/navigation';
import { industries } from '@/content/industries';

/** Slim row of links to the six industry pages (breadcrumb target `/services#industries`). */
export function IndustryLinksSection() {
  return (
    <section
      id="industries"
      aria-labelledby="industries-links-title"
      className="scroll-mt-6 border-b border-border py-section-sm"
    >
      <Container>
        <h2
          id="industries-links-title"
          className="text-headline-small text-heading md:text-headline-medium"
        >
          Solutions for your industry
        </h2>
        <p className="mt-3 max-w-container-narrow text-body-large text-body">
          Discover how our geospatial services and technologies can support the requirements of your
          sector.
        </p>
        <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <li key={industry.slug}>
              <AppLink
                href={industryHref(industry.slug)}
                className="group inline-flex items-center gap-2 rounded-control text-title-medium text-primary underline-offset-4 hover:underline"
              >
                {industry.title}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-fast group-hover:translate-x-1"
                />
              </AppLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
