import { ChevronRight } from 'lucide-react';

import { MediaFrame } from '@/components/ui/media-frame';
import { productImage } from '@/content/media';
import type { Product } from '@/types/content';

interface ProductCardProps {
  product: Product;
}

/**
 * Product tile. The arrow mirrors the design; it becomes a link once product
 * detail pages exist (the card will then wrap in a link to the product's slug).
 */
export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-card pb-6 transition duration-base ease-standard hover:-translate-y-1 hover:shadow-raised">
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
          <span
            aria-hidden="true"
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-nav text-primary-foreground transition duration-base ease-standard group-hover:translate-x-1 group-hover:bg-primary"
          >
            <ChevronRight className="size-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
