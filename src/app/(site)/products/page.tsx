import { ProductCategoryGridSection } from '@/components/sections/products/product-category-grid-section';
import { PageHero } from '@/components/sections/shared/page-hero';
import { routes } from '@/config/navigation';
import { heroMedia } from '@/content/media';
import { createPageMetadata } from '@/lib/metadata';

export const metadata = createPageMetadata({
  title: 'Products/Equipment',
  description:
    'GNSS receivers, monitoring and infrastructure systems, optical instruments, precision agriculture systems, tablets and controllers, and 3D laser scanners.',
  path: routes.products,
});

export default function ProductsPage() {
  return (
    <>
      <PageHero title="Products/Equipment" image={heroMedia.products} />
      <ProductCategoryGridSection />
    </>
  );
}
