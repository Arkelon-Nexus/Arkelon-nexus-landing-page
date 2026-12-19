import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ProductSpecsSection } from '@/components/sections/products/product-specs-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { productCategoryHref, productHref, productInquiryHref, routes } from '@/config/navigation';
import { productHeroImage } from '@/content/media';
import { getProductSpecs, productSpecs } from '@/content/product-specs';
import { getProduct, getProductCategory, productCategories } from '@/content/products';
import { createPageMetadata } from '@/lib/metadata';

// Only products with a spec sheet have a page; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return productCategories.flatMap((category) =>
    category.productSlugs
      .filter((slug) => slug in productSpecs)
      .map((slug) => ({ category: category.slug, product: slug })),
  );
}

async function resolve(props: PageProps<'/products/[category]/[product]'>) {
  const { category: categorySlug, product: productSlug } = await props.params;
  const category = getProductCategory(categorySlug);
  const product = getProduct(productSlug);
  const specs = getProductSpecs(productSlug);
  if (!category || !product || !specs || !category.productSlugs.includes(productSlug)) return null;
  return { category, product, specs };
}

export async function generateMetadata(
  props: PageProps<'/products/[category]/[product]'>,
): Promise<Metadata> {
  const found = await resolve(props);
  if (!found) return {};
  const { category, product } = found;
  return createPageMetadata({
    title: product.name,
    description: `${product.name}: ${product.tagline}. Specifications and product enquiry from Arkelon Nexus Limited.`,
    path: productHref(category.slug, product.slug),
  });
}

export default async function ProductPage(props: PageProps<'/products/[category]/[product]'>) {
  const found = await resolve(props);
  if (!found) notFound();
  const { category, product, specs } = found;

  return (
    <>
      <PageHero
        title={product.name}
        image={productHeroImage(product)}
        breadcrumbs={[
          { label: 'Home', href: routes.home },
          { label: 'Products & Equipment', href: routes.products },
          { label: category.title, href: productCategoryHref(category.slug) },
          { label: product.name },
        ]}
      />
      <ProductSpecsSection
        productName={product.name}
        sections={specs}
        inquiryHref={productInquiryHref(category.slug, product.name)}
        back={{ href: productCategoryHref(category.slug), label: category.title }}
      />
    </>
  );
}
