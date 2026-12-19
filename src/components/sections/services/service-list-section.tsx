import { clsx } from 'clsx';

import { ImageReveal } from '@/components/motion/image-reveal';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { serviceImage } from '@/content/media';
import { services } from '@/content/services';

/**
 * Alternating image/text rows. Each row is an anchor target (`/services#<slug>`)
 * for the Home tiles and footer links. Image and text enter from opposite sides.
 * On small screens the image always comes first.
 */
export function ServiceListSection() {
  return (
    <Section spacing="lg" aria-label="Our services">
      <Container>
        <ul className="space-y-16 lg:space-y-14">
          {services.map((service, index) => {
            const imageOnRight = index % 2 === 1;
            const titleId = `${service.slug}-title`;
            return (
              <li
                key={service.slug}
                id={service.slug}
                aria-labelledby={titleId}
                className="grid scroll-mt-24 items-start gap-8 lg:grid-cols-2 lg:gap-24"
              >
                <div className={clsx(imageOnRight && 'lg:order-last')}>
                  <ImageReveal
                    from={imageOnRight ? 'right' : 'left'}
                    className={clsx(
                      'w-full max-w-md overflow-hidden rounded-card shadow-card',
                      imageOnRight && 'lg:ml-auto',
                    )}
                  >
                    <MediaFrame
                      image={serviceImage(service)}
                      sizes="(min-width: 1024px) 440px, 90vw"
                      className="group aspect-service-photo w-full"
                      imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
                    />
                  </ImageReveal>
                </div>
                <Reveal from={imageOnRight ? 'left' : 'right'} delay={0.2}>
                  <SectionHeading id={titleId} title={service.title} />
                  <p className="mt-6 text-body-large text-body md:text-justify lg:mt-9">
                    {service.description}
                  </p>
                  <ul className="mt-6 list-disc space-y-1 pl-5 text-body-large text-body marker:text-primary">
                    {service.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
