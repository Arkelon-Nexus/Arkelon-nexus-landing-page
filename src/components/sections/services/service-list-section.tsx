import { clsx } from 'clsx';
import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { serviceImage } from '@/content/media';
import { services } from '@/content/services';

/**
 * The nine services as alternating image/text rows. Each row is an anchor target
 * (`/services#<slug>`) for the navigator, Home tiles, footer and industry pages.
 *
 * Content is rendered visible (no scroll-triggered hiding), so fast scrolling and
 * anchor jumps never land on a blank block. On small screens the order is heading,
 * image, then scope; on desktop the image sits beside the text, alternating sides.
 */
export function ServiceListSection() {
  return (
    <Section spacing="lg" aria-label="Our services">
      <Container>
        <ul className="space-y-16 lg:space-y-24">
          {services.map((service, index) => {
            const imageOnRight = index % 2 === 1;
            const titleId = `${service.slug}-title`;
            return (
              <li
                key={service.slug}
                id={service.slug}
                aria-labelledby={titleId}
                className="grid scroll-mt-6 gap-x-24 gap-y-6 lg:grid-cols-2 lg:grid-rows-[auto_1fr]"
              >
                <div
                  className={clsx(
                    'lg:row-start-1',
                    imageOnRight ? 'lg:col-start-1' : 'lg:col-start-2',
                  )}
                >
                  <SectionHeading id={titleId} title={service.title} animated={false} />
                  <p className="mt-6 text-title-large font-medium text-primary-strong">
                    {service.tagline}
                  </p>
                </div>

                <div
                  className={clsx(
                    'lg:row-span-2 lg:row-start-1',
                    imageOnRight ? 'lg:col-start-2' : 'lg:col-start-1',
                  )}
                >
                  <div
                    className={clsx(
                      'w-full max-w-md overflow-hidden rounded-card shadow-card',
                      imageOnRight && 'lg:ml-auto',
                    )}
                  >
                    <MediaFrame
                      image={serviceImage(service)}
                      sizes="(min-width: 1024px) 448px, (min-width: 640px) 448px, 92vw"
                      className="group aspect-service-photo w-full"
                      imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
                    />
                  </div>
                </div>

                <div
                  className={clsx(
                    'lg:row-start-2',
                    imageOnRight ? 'lg:col-start-1' : 'lg:col-start-2',
                  )}
                >
                  <p className="text-body-large text-body">{service.description}</p>
                  <h3 className="mt-6 text-title-medium text-heading">What we offer</h3>
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-body-large text-body marker:text-primary">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className="mt-6 text-body-large text-body">
                    <strong className="font-semibold text-heading">Typical deliverables: </strong>
                    {service.deliverables}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <AppLink
                      href={service.cta.href}
                      className="inline-flex items-center gap-2 rounded-control text-title-medium font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {service.cta.label}
                      <ArrowRight aria-hidden="true" className="size-5" />
                    </AppLink>
                    {service.related?.map((link) => (
                      <AppLink
                        key={link.label}
                        href={link.href}
                        className="rounded-control text-body-large text-body underline underline-offset-4 hover:text-primary"
                      >
                        {link.label}
                      </AppLink>
                    ))}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
