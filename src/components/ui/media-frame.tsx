import { clsx } from 'clsx';
import { ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { type ReactNode } from 'react';

import { resolveAssetSrc } from '@/lib/assets';
import type { ImageAsset } from '@/types/media';

type PlaceholderTone = 'light' | 'dark';

export interface MediaFrameProps {
  image: ImageAsset;
  /** Responsive `sizes` hint for next/image, e.g. `(min-width: 1024px) 33vw, 100vw`. */
  sizes: string;
  /** `cover` crops to fill (photos); `contain` letterboxes (product shots, logos, flyers). */
  fit?: 'cover' | 'contain';
  /** Background/ornamental images get empty alt text. */
  decorative?: boolean;
  /** Above-the-fold (LCP) image: load eagerly with high fetch priority. */
  eager?: boolean;
  /** Placeholder colour; use `dark` where white text sits on top. */
  placeholderTone?: PlaceholderTone;
  /**
   * `block` (default) sizes the frame via `className` (aspect ratio, width, ...);
   * `fill` stretches it over its positioned parent, e.g. a hero background.
   */
  layout?: 'block' | 'fill';
  /** Sizing/shape of the frame (aspect ratio, radius, ...). */
  className?: string;
  imageClassName?: string;
  children?: ReactNode;
}

const placeholderToneClasses: Record<PlaceholderTone, string> = {
  light: 'bg-surface-muted text-muted',
  dark: 'bg-background-inverse text-muted-inverse',
};

/**
 * Renders a design image slot: the real image once its file exists in /public,
 * otherwise a same-sized placeholder labelled with the expected file path.
 */
export function MediaFrame({
  image,
  sizes,
  fit = 'cover',
  decorative = false,
  eager = false,
  placeholderTone = 'light',
  layout = 'block',
  className,
  imageClassName,
  children,
}: MediaFrameProps) {
  const src = resolveAssetSrc(image.src);

  return (
    <div
      className={clsx(
        'overflow-hidden',
        layout === 'fill' ? 'absolute inset-0' : 'relative',
        className,
      )}
    >
      {src ? (
        <Image
          src={src}
          alt={decorative ? '' : image.alt}
          fill
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          className={clsx(fit === 'cover' ? 'object-cover' : 'object-contain', imageClassName)}
        />
      ) : (
        <div
          {...(decorative ? { 'aria-hidden': true } : { role: 'img', 'aria-label': image.alt })}
          className={clsx(
            'absolute inset-0 flex flex-col items-center justify-end gap-2 p-4 text-center',
            placeholderToneClasses[placeholderTone],
          )}
        >
          <ImageIcon aria-hidden="true" className="size-8 opacity-60" />
          <span className="break-all text-label-small opacity-80">{image.src}</span>
        </div>
      )}
      {children}
    </div>
  );
}
