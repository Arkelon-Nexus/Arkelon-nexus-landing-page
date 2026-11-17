import { clsx } from 'clsx';
import Image from 'next/image';

import { brandMedia } from '@/content/media';
import { resolveAssetSrc } from '@/lib/assets';

type LogoTone = 'default' | 'inverse';

interface SiteLogoProps {
  tone?: LogoTone;
  /** Box size; the logo is contained within it. */
  className?: string;
  /** Pass `true` for the header logo, which is above the fold. */
  eager?: boolean;
}

const wordmarkToneClasses: Record<LogoTone, string> = {
  default: 'text-primary',
  inverse: 'text-heading-inverse',
};

/**
 * Brand logo. Falls back to a text wordmark until the logo file is added, which
 * keeps the header/footer usable (and correctly labelled) without the asset.
 */
export function SiteLogo({ tone = 'default', className, eager = false }: SiteLogoProps) {
  const asset = brandMedia.logo;
  const src = resolveAssetSrc(asset.src);

  if (!src) {
    return (
      <span
        className={clsx(
          'flex flex-col justify-center text-title-medium font-bold uppercase leading-tight',
          wordmarkToneClasses[tone],
          className,
        )}
      >
        <span>Arkelon Nexus</span>
        <span>Limited</span>
      </span>
    );
  }

  return (
    <span className={clsx('relative block', className)}>
      <Image
        src={src}
        alt={asset.alt}
        fill
        sizes="128px"
        loading={eager ? 'eager' : 'lazy'}
        className="object-contain object-left"
      />
    </span>
  );
}
