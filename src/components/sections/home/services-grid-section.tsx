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

/** Grid of photo tiles, each linking to that service on the Services page. */
export function ServicesGridSection() {
  return (
    <Section aria-labelledby="our-services-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="our-services-title" title="Our Services" />
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal as="li" key={service.slug} from="bottom" delay={staggerDelay(index)}>
              <TiltCard>
                <AppLink
                  href={serviceHref(service.slug)}
                  className="group block overflow-hidden rounded-card shadow-card transition-shadow duration-base hover:shadow-raised"
                >
                  <MediaFrame
                    image={serviceImage(service)}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    decorative
                    placeholderTone="dark"
                    className="aspect-tile-compact sm:aspect-tile"
                    imageClassName="transition-transform duration-slow ease-standard group-hover:scale-110"
                  >
                    <div className="absolute inset-0 flex items-center justify-center bg-tile-scrim p-6">
                      <h3 className="text-center text-headline-large text-heading-inverse transition-transform duration-base ease-standard group-hover:-translate-y-1 lg:text-display-small">
                        {service.title}
                      </h3>
                    </div>
                  </MediaFrame>
                </AppLink>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
