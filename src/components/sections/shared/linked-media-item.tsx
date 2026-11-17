import { AppLink } from '@/components/ui/app-link';
import { MediaFrame } from '@/components/ui/media-frame';
import type { LinkedMedia } from '@/content/media';

interface LinkedMediaItemProps {
  item: LinkedMedia;
  sizes: string;
  /** Frame size/shape. */
  className?: string;
}

/** An image that becomes a link once the client supplies its destination. */
export function LinkedMediaItem({ item, sizes, className }: LinkedMediaItemProps) {
  const frame = (
    <MediaFrame
      image={item.image}
      sizes={sizes}
      fit="contain"
      className={className}
      imageClassName="transition-transform duration-base ease-standard group-hover:scale-105"
    />
  );

  if (!item.href) return <div className="group">{frame}</div>;

  return (
    <AppLink
      href={item.href}
      className="group block rounded-control transition-transform duration-base hover:-translate-y-1"
    >
      {frame}
    </AppLink>
  );
}
