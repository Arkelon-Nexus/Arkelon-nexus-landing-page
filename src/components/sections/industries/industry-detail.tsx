import { ArrowRight, Check, ChevronDown } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import {
  contactTopicHref,
  industryHref,
  projectEnquirySectorHref,
  routes,
  serviceHref,
} from '@/config/navigation';
import { findIndustry, type Industry } from '@/content/industries';
import { services } from '@/content/services';

const textLinkClassName =
  'inline-flex items-center gap-1.5 rounded-control font-medium text-primary underline-offset-4 hover:underline';

/** Body of an industry landing page (below the hero). Content is visible without animation. */
export function IndustryDetail({ industry }: { industry: Industry }) {
  const relatedServices = industry.serviceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service) => service !== undefined);
  const relatedIndustries = industry.related
    .map((slug) => findIndustry(slug))
    .filter((item) => item !== undefined);

  return (
    <>
      {/* Overview, audience and the illustrative image. */}
      <Section spacing="lg" aria-labelledby="industry-overview-title">
        <Container className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading animated={false} id="industry-overview-title" title="Overview" />
            <p className="mt-6 text-body-large text-body lg:mt-9">{industry.overview}</p>
            <h3 className="mt-8 text-title-large text-heading">Who we support</h3>
            <p className="mt-3 text-body-large text-body">{industry.audience}</p>
          </div>
          <figure className="mx-auto w-full max-w-industry-photo lg:mt-2">
            <MediaFrame
              image={industry.image}
              eager
              sizes="(min-width: 1024px) 560px, 92vw"
              className="aspect-industry-photo w-full rounded-card shadow-card"
            />
            <figcaption className="mt-2 text-body-small text-muted">Illustrative image.</figcaption>
          </figure>
        </Container>
      </Section>

      {/* Solutions with links to the related services. */}
      <Section tone="subtle" spacing="lg" aria-labelledby="industry-solutions-title">
        <Container>
          <SectionHeading animated={false} id="industry-solutions-title" title="Our Solutions" />
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {industry.solutions.map((solution) => (
              <li key={solution.title} className="rounded-card bg-surface p-6 shadow-card">
                <h3 className="text-title-large text-heading">{solution.title}</h3>
                <p className="mt-3 text-body-large text-body">{solution.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <h3 className="text-title-medium text-heading">Related services</h3>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-body-large">
              {relatedServices.map((service) => (
                <li key={service.slug}>
                  <AppLink href={serviceHref(service.slug)} className={textLinkClassName}>
                    {service.title}
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Value, deliverables and technology. */}
      <Section spacing="lg" aria-labelledby="industry-value-title">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              animated={false}
              id="industry-value-title"
              title="The Value We Deliver"
            />
            <p className="mt-6 text-body-large text-body lg:mt-9">{industry.value}</p>
            <h3 className="mt-10 text-title-large text-heading">Technology we deploy</h3>
            <p className="mt-3 text-body-large text-body">{industry.technology}</p>
            <AppLink href={routes.products} className={`${textLinkClassName} mt-4 text-body-large`}>
              Explore Products &amp; Equipment
              <ArrowRight aria-hidden="true" className="size-4" />
            </AppLink>
          </div>
          <div className="rounded-card border border-border bg-background-subtle p-6 md:p-8">
            <h3 className="text-title-large text-heading">Typical deliverables</h3>
            <ul className="mt-5 space-y-3 text-body-large text-body">
              {industry.deliverables.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* FAQs as native disclosure widgets (keyboard and screen-reader friendly). */}
      <Section tone="subtle" spacing="lg" aria-labelledby="industry-faq-title">
        <Container>
          <SectionHeading
            animated={false}
            id="industry-faq-title"
            title="Frequently Asked Questions"
          />
          <div className="mt-10 max-w-container-narrow divide-y divide-border rounded-card border border-border bg-surface">
            {industry.faqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-control text-title-medium text-heading [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    aria-hidden="true"
                    className="size-5 shrink-0 transition-transform duration-fast group-open:rotate-180"
                  />
                </summary>
                <p className="mt-3 text-body-large text-body">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </Section>

      {/* Conversion. */}
      <section aria-labelledby="industry-cta-title" className="py-section lg:py-section-lg">
        <Container className="text-center">
          <h2
            id="industry-cta-title"
            className="text-headline-medium text-heading md:text-display-small"
          >
            Let&apos;s Discuss Your Requirements.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-body-large text-body">
            Tell us about your site, objectives and required outputs, and our team will help you
            define a fit-for-purpose approach.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink
              href={projectEnquirySectorHref(industry.slug)}
              variant="strong"
              size="lg"
              wrap
            >
              {industry.ctaLabel}
            </ButtonLink>
            {industry.offersDemo ? (
              <ButtonLink
                href={contactTopicHref('demo')}
                variant="ghost"
                size="lg"
                className="border border-border-strong"
              >
                Request a Demo
              </ButtonLink>
            ) : (
              <ButtonLink
                href={routes.products}
                variant="ghost"
                size="lg"
                className="border border-border-strong"
              >
                Explore Products &amp; Equipment
              </ButtonLink>
            )}
          </div>
        </Container>
      </section>

      {/* Related navigation. */}
      <nav aria-label="Related industries" className="border-t border-border py-10">
        <Container className="flex flex-col gap-4 text-body-large md:flex-row md:items-center md:justify-between">
          <AppLink href={routes.services} className={textLinkClassName}>
            <ArrowRight aria-hidden="true" className="size-4 rotate-180" />
            Back to Our Services
          </AppLink>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {relatedIndustries.map((item) => (
              <li key={item.slug}>
                <AppLink href={industryHref(item.slug)} className={textLinkClassName}>
                  {item.title}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </AppLink>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </>
  );
}
