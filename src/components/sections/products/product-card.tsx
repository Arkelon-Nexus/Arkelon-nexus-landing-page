import { ChevronRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';
import { MediaFrame } from '@/components/ui/media-frame';
import { productHref, productInquiryHref } from '@/config/navigation';
import { productImage } from '@/content/media';
import { getProductSpecs } from '@/content/product-specs';
import type { Product } from '@/types/content';

interface ProductCardProps {
  product: Product;
  /** Category the card is listed under; pre-selected on the inquiry form. */
  categorySlug: string;
}

/**
 * Product tile. The whole card (via the arrow link's stretched hit area) opens the
 * product's spec page when it has one, otherwise Talk To Sales pre-filled for it.
 */
export function ProductCard({ product, categorySlug }: ProductCardProps) {
  const hasDetailPage = Boolean(getProductSpecs(product.slug));
  const href = hasDetailPage
    ? productHref(categorySlug, product.slug)
    : productInquiryHref(categorySlug, product.name);
  const label = hasDetailPage
    ? `View ${product.name} specifications`
    : `Ask sales about the ${product.name}`;

  return (
    <article className="group relative flex h-full flex-col rounded-card pb-6 transition duration-base ease-standard hover:-translate-y-1 hover:shadow-raised">
      <MediaFrame
        image={productImage(product)}
        sizes="(min-width: 1024px) 340px, (min-width: 640px) 45vw, 90vw"
        fit="contain"
        className="aspect-product rounded-t-card bg-surface"
        imageClassName="p-4 transition-transform duration-slow ease-standard group-hover:scale-105"
      />
      <div className="flex flex-1 flex-col border-t border-border px-4 pt-6 lg:px-6">
        <h3 className="text-title-card text-heading">{product.name}</h3>
        <div className="mt-3 flex items-center justify-between gap-4">
          <p className="text-body-medium text-muted">{product.tagline}</p>
          <AppLink
            href={href}
            aria-label={label}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-nav text-primary-foreground transition duration-base ease-standard after:absolute after:inset-0 group-hover:translate-x-1 group-hover:bg-primary"
          >
            <ChevronRight aria-hidden="true" className="size-5" />
          </AppLink>
        </div>
      </div>
    </article>
  );
}
