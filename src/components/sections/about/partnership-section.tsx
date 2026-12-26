import { ArrowRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { contactTopicHref, routes } from '@/config/navigation';
import { partnershipParagraphs } from '@/content/company';
import { brandMedia, partners } from '@/content/media';

/** SingularXYZ partnership: copy beside an Arkelon × SingularXYZ logo lockup. */
export function PartnershipSection() {
  const singularXyz = partners.find((partner) => partner.slug === 'singularxyz');

  return (
    <Section spacing="lg" aria-labelledby="partnership-title">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            id="partnership-title"
            title="Global Technology. Local Expertise."
            animated={false}
          />
          <div className="mt-8 space-y-5 text-body-large text-body">
            {partnershipParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={routes.products} variant="strong" size="lg" wrap>
              Explore Products &amp; Equipment
            </ButtonLink>
            <AppLink
              href={contactTopicHref('partnership')}
              className="inline-flex items-center gap-2 rounded-control text-title-medium font-semibold text-primary underline-offset-4 hover:underline"
            >
              Partnership Enquiries
              <ArrowRight aria-hidden="true" className="size-5" />
            </AppLink>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center gap-6 rounded-card border border-border bg-surface p-8 shadow-card sm:flex-row sm:gap-10 lg:p-12">
          <MediaFrame
            image={brandMedia.horizontalLogo}
            fit="contain"
            sizes="220px"
            className="aspect-header-logo w-44 lg:w-52"
          />
          <span aria-hidden="true" className="h-px w-16 bg-border-strong sm:h-20 sm:w-px" />
          {singularXyz ? (
            <MediaFrame
              image={singularXyz.image}
              fit="contain"
              sizes="240px"
              className="aspect-distributor-logo w-48 lg:w-56"
            />
          ) : null}
        </div>
      </Container>
    </Section>
  );
}
