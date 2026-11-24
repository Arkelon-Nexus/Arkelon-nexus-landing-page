import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { getCategoryProducts } from '@/content/products';
import type { ProductCategory } from '@/types/content';
import { staggerDelay } from '@/utils/motion';

import { CategoryTabs } from './category-tabs';
import { ProductCard } from './product-card';

interface ProductCategorySectionProps {
  category: ProductCategory;
}

/** Category listing: category tabs, heading, then a three-column product grid. */
export function ProductCategorySection({ category }: ProductCategorySectionProps) {
  const products = getCategoryProducts(category);
  const titleId = `${category.slug}-title`;

  return (
    <Section spacing="md" aria-labelledby={titleId}>
      <Container>
        <Reveal from="top">
          <CategoryTabs activeSlug={category.slug} />
        </Reveal>
        <Reveal from="left" className="mt-10 lg:mt-14">
          <SectionHeading id={titleId} title={category.heading} />
        </Reveal>
        <ul className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-x-12">
          {products.map((product, index) => (
            <Reveal as="li" key={product.slug} from="bottom" delay={staggerDelay(index)}>
              <TiltCard className="h-full" maxTilt={6}>
                <ProductCard product={product} categorySlug={category.slug} />
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
