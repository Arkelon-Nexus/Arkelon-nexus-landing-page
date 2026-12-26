import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { IndustryDetail } from '@/components/sections/industries/industry-detail';
import { PageHero } from '@/components/sections/shared/page-hero';
import { ButtonLink } from '@/components/ui/button';
import { industryHref, projectEnquirySectorHref, routes } from '@/config/navigation';
import { findIndustry, industries } from '@/content/industries';
import { createPageMetadata } from '@/lib/metadata';

// Only the six industries exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata(
  props: PageProps<'/services/industries/[slug]'>,
): Promise<Metadata> {
  const { slug } = await props.params;
  const industry = findIndustry(slug);
  if (!industry) return {};

  return createPageMetadata({
    title: industry.seoTitle,
    description: industry.metaDescription,
    path: industryHref(industry.slug),
  });
}

export default async function IndustryPage(props: PageProps<'/services/industries/[slug]'>) {
  const { slug } = await props.params;
  const industry = findIndustry(slug);
  if (!industry) notFound();

  return (
    <>
      <PageHero
        title={industry.title}
        image={industry.image}
        size="short"
        breadcrumbs={[
          { label: 'Home', href: routes.home },
          { label: 'Services', href: routes.services },
          { label: 'Industries', href: `${routes.services}#industries` },
          { label: industry.title },
        ]}
      >
        <p className="mt-4 max-w-xl text-title-large text-body-inverse md:text-headline-small">
          {industry.tagline}
        </p>
        <ButtonLink
          href={projectEnquirySectorHref(industry.slug)}
          variant="inverse"
          size="lg"
          wrap
          className="mt-8"
        >
          {industry.ctaLabel}
        </ButtonLink>
      </PageHero>
      <IndustryDetail industry={industry} />
    </>
  );
}
