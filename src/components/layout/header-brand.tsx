import Image from 'next/image';

import { AppLink } from '@/components/ui/app-link';
import { routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { brandMedia } from '@/content/media';
import { resolveAssetSrc } from '@/lib/assets';

/** Header brand: the horizontal logo (compass with the company name beside it). */
export function HeaderBrand() {
  const logo = brandMedia.horizontalLogo;
  const src = resolveAssetSrc(logo.src);

  return (
    <AppLink
      href={routes.home}
      aria-label={`${siteConfig.name} home`}
      className="block rounded-control"
    >
      {src ? (
        <Image
          src={src}
          alt={logo.alt}
          width={436}
          height={240}
          loading="eager"
          sizes="(min-width: 1280px) 146px, (min-width: 768px) 117px, 102px"
          className="aspect-header-logo h-14 w-auto md:h-16 xl:h-20"
        />
      ) : (
        <span className="text-title-medium font-bold uppercase text-primary-strong">
          {siteConfig.name}
        </span>
      )}
    </AppLink>
  );
}
