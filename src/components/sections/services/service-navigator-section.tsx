import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { serviceHref } from '@/config/navigation';
import { services } from '@/content/services';

/** Short introduction and a compact 3 × 3 index of jump links to the nine services. */
export function ServiceNavigatorSection() {
  return (
    <Section tone="subtle" spacing="md" aria-labelledby="service-navigation-title">
      <Container>
        <SectionHeading
          animated={false}
          id="service-navigation-title"
          title="End-to-end geospatial solutions"
          description="Explore our professional services, technology solutions and capacity development offerings. Whether you need dependable spatial data, a technology deployment or practical training, we can help define an approach tailored to your requirements."
        />
        <nav
          id="service-navigation"
          aria-label="Services on this page"
          className="mt-10 scroll-mt-6"
        >
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
            {services.map((service) => (
              <li key={service.slug}>
                <AppLink
                  href={serviceHref(service.slug)}
                  className="group flex h-full items-center justify-between gap-4 rounded-card border border-border bg-surface px-5 py-4 text-title-medium text-primary-strong transition duration-fast ease-standard hover:border-primary hover:shadow-card"
                >
                  {service.title}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-fast group-hover:translate-x-1"
                  />
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </Section>
  );
}
