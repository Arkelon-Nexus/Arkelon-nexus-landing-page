import { MediaFrame } from '@/components/ui/media-frame';
import { featuredProductImage } from '@/content/media';
import type { Product } from '@/types/content';

interface FeaturedProductBannerProps {
  product: Product;
}

/**
 * Large promotional banner at the top of a category, text over the product artwork.
 * 16:9 on its own row; on desktop it matches the height of the product card beside it.
 */
export function FeaturedProductBanner({ product }: FeaturedProductBannerProps) {
  return (
    <article data-surface="inverse" className="group lg:h-full">
      <MediaFrame
        image={featuredProductImage(product)}
        sizes="(min-width: 1024px) 740px, 90vw"
        decorative
        placeholderTone="dark"
        className="aspect-featured rounded-control shadow-card lg:aspect-auto lg:h-full"
        imageClassName="transition-transform duration-slow ease-standard group-hover:scale-105"
      >
        <div className="absolute inset-0 bg-hero-scrim p-6 sm:p-10 lg:p-12">
          <h3 className="max-w-xs text-title-large font-medium text-heading-inverse sm:text-headline-small sm:font-medium">
            {product.name}
          </h3>
          <p className="mt-3 max-w-sm text-body-large text-body-inverse">{product.tagline}</p>
        </div>
      </MediaFrame>
    </article>
  );
}
