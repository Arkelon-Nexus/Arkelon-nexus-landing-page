import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { partners } from '@/content/media';

interface DistributorBannerProps {
  /** Where "Explore Catalogue" goes: the Products page, or the category grid on it. */
  catalogueHref: string;
}

/**
 * "Official authorised distributor" card for Singular XYZ, shown under the home and
 * Products heroes.
 */
export function DistributorBanner({ catalogueHref }: DistributorBannerProps) {
  const singularXyz = partners[0];

  return (
    <section aria-labelledby="distributor-title" className="py-10 lg:py-12">
      <Container>
        <Reveal from="bottom">
          <div className="grid items-center gap-6 rounded-card border-l-8 border-primary-strong bg-surface-raised p-6 shadow-raised sm:p-8 md:grid-cols-distributor md:gap-8">
            {singularXyz ? (
              <MediaFrame
                image={singularXyz.image}
                sizes="220px"
                fit="contain"
                className="aspect-distributor-logo w-44 lg:w-52"
              />
            ) : null}
            <div>
              <p className="inline-block rounded-full bg-accent-warm/10 px-3 py-1 text-label-large uppercase tracking-wide text-accent-warm">
                Official authorised distributor
              </p>
              <h2
                id="distributor-title"
                className="mt-3 text-title-large font-bold text-heading lg:text-headline-small lg:font-bold"
              >
                Exclusive authorised distributor of Singular XYZ products in Nigeria
              </h2>
              <p className="mt-2 text-body-medium text-body">
                Genuine GNSS, optical laser &amp; precision agriculture solutions with full OEM
                warranty
              </p>
            </div>
            <ButtonLink
              href={catalogueHref}
              variant="strong"
              className="justify-self-start md:justify-self-end"
            >
              Explore Catalogue
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
