import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { contactTopicHref, routes } from '@/config/navigation';

const inlineLinks = [
  { label: 'Request Equipment Pricing', href: routes.talkToSales },
  { label: 'Request a Demo', href: contactTopicHref('demo') },
  { label: 'Technical Support', href: contactTopicHref('support') },
  { label: 'Talk to Our Experts', href: routes.contact },
  { label: 'Partnership Enquiries', href: contactTopicHref('partnership') },
] as const;

/** Services page closing call to action, with routes for each kind of enquiry. */
export function ServicesCtaSection() {
  return (
    <section aria-labelledby="services-cta-title" className="py-section lg:py-section-lg">
      <Container className="text-center">
        <h2
          id="services-cta-title"
          className="text-headline-medium text-heading md:text-display-small"
        >
          Let&apos;s Turn Your Requirements into Precise Solutions.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-body-large text-body">
          Planning a survey, exploring new technology or looking to develop your team&apos;s
          capabilities? Tell us what you need, and let&apos;s identify the right approach together.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href={routes.projectEnquiry} variant="strong" size="lg">
            Discuss Your Project
          </ButtonLink>
          <ButtonLink
            href={routes.products}
            variant="ghost"
            size="lg"
            wrap
            className="border border-border-strong"
          >
            Explore Products &amp; Equipment
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-x-6 gap-y-2 text-body-large">
          {inlineLinks.map((link) => (
            <li key={link.label}>
              <AppLink
                href={link.href}
                className="rounded-control text-primary underline underline-offset-4 hover:text-primary-strong"
              >
                {link.label}
              </AppLink>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
