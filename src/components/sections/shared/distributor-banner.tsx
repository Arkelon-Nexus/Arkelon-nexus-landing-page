import { BadgeCheck, GraduationCap, Headset, ShieldCheck, type LucideIcon } from 'lucide-react';

import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { routes } from '@/config/navigation';
import { partners } from '@/content/media';

interface DistributorBannerProps {
  /** Where "Discover Our Technologies" goes: the Products page, or its category grid. */
  catalogueHref: string;
}

const benefits: readonly { label: string; icon: LucideIcon }[] = [
  { label: 'Genuine Technology', icon: BadgeCheck },
  { label: 'Manufacturer Warranty', icon: ShieldCheck },
  { label: 'Professional Training', icon: GraduationCap },
  { label: 'After-Sales Support', icon: Headset },
];

/**
 * "Strategic technology partnership" card for Singular XYZ, shown under the home and
 * Products & Equipment heroes.
 */
export function DistributorBanner({ catalogueHref }: DistributorBannerProps) {
  const singularXyz = partners[0];

  return (
    <section aria-labelledby="distributor-title" className="py-6 lg:py-8">
      <Container>
        <Reveal from="bottom">
          <div className="rounded-card border-l-8 border-primary-strong bg-surface-raised p-5 shadow-raised sm:p-6 lg:border-l-stripe lg:px-10 lg:py-7">
            <div className="grid items-center gap-4 md:grid-cols-distributor md:gap-10">
              {singularXyz ? (
                <MediaFrame
                  image={singularXyz.image}
                  sizes="240px"
                  fit="contain"
                  className="aspect-distributor-logo w-36 sm:w-44 lg:w-56"
                />
              ) : null}
              <div>
                <p className="inline-block rounded-full bg-secondary px-3 py-1 text-label-medium uppercase tracking-wide text-primary sm:text-label-large">
                  Strategic technology partnership
                </p>
                <h2
                  id="distributor-title"
                  className="mt-2 text-title-large font-bold text-heading lg:text-headline-small lg:font-bold"
                >
                  Bringing Global Innovation Closer to You.
                </h2>
                <p className="mt-1 text-body-medium font-medium text-heading">
                  Nigeria&apos;s Exclusive Authorised Distributor of SingularXYZ Products &amp;
                  Solutions.
                </p>
                <p className="mt-1 text-body-medium text-body md:text-justify">
                  Through our partnership with SingularXYZ, we empower professionals, businesses and
                  industries with advanced geospatial technologies, practical expertise and reliable
                  local support.
                </p>
              </div>
            </div>

            {/* Full-width rule under the logo and text, as in the design. */}
            <hr className="mt-4 border-border" />

            <div className="pt-4 md:ml-distributor-offset">
              <ul className="grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-x-12">
                {benefits.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-center gap-2 text-body-small text-body sm:gap-3 sm:text-body-medium"
                  >
                    <Icon aria-hidden="true" className="size-5 shrink-0 text-accent-green" />
                    {label}
                  </li>
                ))}
              </ul>
              {/* Each button lines up with a benefits column above it. */}
              <div className="mt-4 flex flex-col items-center gap-3 sm:grid sm:grid-cols-2 sm:items-start sm:gap-x-12">
                <ButtonLink href={catalogueHref} variant="strong" className="sm:justify-self-start">
                  Discover Our Technologies
                </ButtonLink>
                <ButtonLink
                  href={routes.contact}
                  variant="ghost"
                  className="border border-border-strong sm:justify-self-start"
                >
                  Talk to Our Experts
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
