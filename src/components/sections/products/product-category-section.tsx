import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { getCategoryProducts, getFeaturedProduct } from '@/content/products';
import type { ProductCategory } from '@/types/content';
import { staggerDelay } from '@/utils/motion';

import { FeaturedProductBanner } from './featured-product-banner';
import { ProductCard } from './product-card';

interface ProductCategorySectionProps {
  category: ProductCategory;
}

/**
 * Category listing. The featured banner spans two columns, so the first product
 * sits beside it on desktop and the rest flow into a three-column grid. The banner
 * slides in from the left, its neighbour from the right, then rows ripple upwards.
 */
export function ProductCategorySection({ category }: ProductCategorySectionProps) {
  const featured = getFeaturedProduct(category);
  const products = getCategoryProducts(category);
  const titleId = `${category.slug}-title`;

  return (
    <Section spacing="md" aria-labelledby={titleId}>
      <Container>
        <Reveal from="left">
          <SectionHeading id={titleId} title={category.heading} />
        </Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-12">
          {featured ? (
            <Reveal as="li" from="left" className="sm:col-span-2">
              <FeaturedProductBanner product={featured} />
            </Reveal>
          ) : null}
          {products.map((product, index) => {
            const besideBanner = featured !== undefined && index === 0;
            return (
              <Reveal
                as="li"
                key={product.slug}
                from={besideBanner ? 'right' : 'bottom'}
                delay={besideBanner ? 0.15 : staggerDelay(index)}
              >
                <TiltCard className="h-full" maxTilt={6}>
                  <ProductCard product={product} />
                </TiltCard>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}
