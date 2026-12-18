import { HeadingRule } from '@/components/motion/heading-rule';
import { Reveal } from '@/components/motion/reveal';
import { TiltCard } from '@/components/motion/tilt-card';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import { Section } from '@/components/ui/section';
import { productCategoryHref } from '@/config/navigation';
import { productCategoryImage } from '@/content/media';
import { productCategories } from '@/content/products';
import { alternatingSide } from '@/utils/motion';

/** Products hub: one card per category, linking to the category page. */
export function ProductCategoryGridSection() {
  return (
    <Section
      id="product-categories"
      spacing="md"
      aria-label="Product categories"
      className="scroll-mt-8"
    >
      <Container>
        <ul className="grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-y-20">
          {productCategories.map((category, index) => (
            <Reveal as="li" key={category.slug} from={alternatingSide(index)}>
              <AppLink
                href={productCategoryHref(category.slug)}
                className="group block rounded-card text-center"
              >
                <TiltCard maxTilt={5}>
                  <MediaFrame
                    image={productCategoryImage(category)}
                    sizes="(min-width: 768px) 560px, 90vw"
                    decorative
                    className="aspect-category rounded-card bg-surface-field shadow-card transition-shadow duration-base group-hover:shadow-raised"
                    imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
                  />
                </TiltCard>
                <h2 className="mt-8 text-headline-medium transition-colors duration-base group-hover:text-primary md:text-display-small">
                  {category.title}
                </h2>
                <HeadingRule align="center" className="mt-4" />
              </AppLink>
            </Reveal>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
