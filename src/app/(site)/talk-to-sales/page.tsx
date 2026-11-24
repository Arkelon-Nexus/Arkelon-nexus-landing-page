import { Suspense } from 'react';

import { Reveal } from '@/components/motion/reveal';
import { ProductInquiryForm } from '@/components/sections/sales/product-inquiry-form';
import { PageHero } from '@/components/sections/shared/page-hero';
import { Container } from '@/components/ui/container';
import { SectionHeading } from '@/components/ui/section-heading';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { productCategories } from '@/content/products';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Talk To Sales',
  description:
    'Request a quote or product information on GNSS receivers, optical instruments, precision agriculture systems, tablets, controllers and laser scanners.',
  path: routes.talkToSales,
});

// Checkbox order and labels as in the design (rows of three).
const INQUIRY_ORDER = [
  'geospatial',
  'agriculture',
  'tablets-and-controllers',
  'optical-instruments',
  'monitoring-and-infrastructure',
  'laser-scanners',
];
const INQUIRY_LABELS: Record<string, string> = {
  'tablets-and-controllers': 'Tablets & Controller',
};

const categories = INQUIRY_ORDER.flatMap((slug) => {
  const category = productCategories.find((item) => item.slug === slug);
  return category ? [{ slug, title: INQUIRY_LABELS[slug] ?? category.title }] : [];
});

export default function TalkToSalesPage() {
  return (
    <>
      <PageHero title="Talk To Sales" image={heroMedia.contact} />

      <section aria-labelledby="product-inquiry-title">
        <div className="bg-background-subtle pt-section lg:pt-section-lg">
          <Container>
            <Reveal from="left">
              <SectionHeading id="product-inquiry-title" title="Product Inquiry" />
            </Reveal>
          </Container>
        </div>
        {/* Tinted band runs behind the first row of fields, as in the design. */}
        <div className="bg-form-band pb-section pt-10">
          <Container>
            <Reveal from="bottom" amount={0.05}>
              {/* useSearchParams needs a Suspense boundary so the page can stay static. */}
              <Suspense>
                <ProductInquiryForm categories={categories} />
              </Suspense>
            </Reveal>
          </Container>
        </div>
      </section>
    </>
  );
}
