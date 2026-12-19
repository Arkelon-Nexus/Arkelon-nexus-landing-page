import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { serviceHref } from '@/config/navigation';
import { serviceImage } from '@/content/media';
import { services } from '@/content/services';
import { staggerDelay } from '@/utils/motion';

/** Home "Our Services": photo cards with a short teaser and a "Learn more" link. */
export function ServicesGridSection() {
  return (
    <Section spacing="lg" aria-labelledby="services-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="services-title" title="Our Services" />
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} from="bottom" delay={staggerDelay(index)}>
              <TiltCard className="h-full" maxTilt={5}>
                <article className="group flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-card transition-shadow duration-base hover:shadow-raised">
                  <MediaFrame
                    image={serviceImage(service)}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    decorative
                    placeholderTone="dark"
                    className="aspect-service-photo"
                    imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-title-large font-medium text-heading">{service.title}</h3>
                    <p className="mt-2 text-body-medium text-body">
                      {service.summary}…{' '}
                      <AppLink
                        href={serviceHref(service.slug)}
                        className="whitespace-nowrap font-medium text-primary hover:underline"
                      >
                        Learn more
                        <span className="sr-only"> about {service.title}</span>
                      </AppLink>
                    </p>
                  </div>
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
