import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProductCategorySection } from '@/components/sections/products/product-category-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { productCategoryHref, routes } from '@/config/navigation';
import { heroMedia, productCategoryHeroImage } from '@/content/media';
import { getCategoryProducts, getProductCategory, productCategories } from '@/content/products';
import { resolveAssetSrc } from '@/lib/assets';
import { createPageMetadata } from '@/lib/metadata';

// Only the known categories exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return productCategories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata(
  props: PageProps<'/products/[category]'>,
): Promise<Metadata> {
  const { category: slug } = await props.params;
  const category = getProductCategory(slug);
  if (!category) return {};

  const productNames = getCategoryProducts(category)
    .slice(0, 4)
    .map((product) => product.name);

  return createPageMetadata({
    title: `${category.heading} | Products & Equipment`,
    description: `${category.heading} equipment supplied and supported by Arkelon Nexus Limited, including ${productNames.join(', ')}.`,
    path: productCategoryHref(category.slug),
  });
}

export default async function ProductCategoryPage(props: PageProps<'/products/[category]'>) {
  const { category: slug } = await props.params;
  const category = getProductCategory(slug);
  if (!category) notFound();

  // Each category can have its own hero photo; otherwise reuse the hub hero.
  const categoryHero = productCategoryHeroImage(category);
  const heroImage = resolveAssetSrc(categoryHero.src) ? categoryHero : heroMedia.products;

  return (
    <>
      <PageHero
        title="Products & Equipment"
        image={heroImage}
        breadcrumbs={[
          { label: 'Home', href: routes.home },
          { label: 'Products & Equipment', href: routes.products },
          { label: category.title },
        ]}
      />
      <ProductCategorySection category={category} />
    </>
  );
}
