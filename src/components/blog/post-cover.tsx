import { clsx } from 'clsx';
import Image from 'next/image';

import { mediaUrl } from '@/utils/media-url';

interface PostCoverProps {
  mediaId: string | null;
  sizes: string;
  /** Frame shape, e.g. `aspect-video rounded-card`. */
  className?: string;
  imageClassName?: string;
  eager?: boolean;
}

/**
 * Post cover image from the media library, or a branded panel when a post has no
 * cover. Decorative: the post title always accompanies it.
 */
export function PostCover({
  mediaId,
  sizes,
  className,
  imageClassName,
  eager = false,
}: PostCoverProps) {
  return (
    <div className={clsx('relative overflow-hidden bg-brand-band', className)}>
      {mediaId ? (
        <Image
          src={mediaUrl(mediaId)}
          alt=""
          fill
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          className={clsx('object-cover', imageClassName)}
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center text-title-medium font-bold uppercase tracking-widest text-heading-inverse/70"
        >
          Arkelon Nexus
        </span>
      )}
    </div>
  );
}
