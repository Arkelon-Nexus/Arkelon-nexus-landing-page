import Image from 'next/image';

import { AppLink } from '@/components/ui/app-link';
import { routes } from '@/config/navigation';
import { siteConfig } from '@/config/site';
import { brandMedia } from '@/content/media';
import { resolveAssetSrc } from '@/lib/assets';

/**
 * Header brand: the compass mark with the company name and tagline as text beside it.
 * Text stays legible in the slimmer header, where the stacked logo's small lettering
 * would not.
 */
export function HeaderBrand() {
  const markSrc = resolveAssetSrc(brandMedia.mark.src);

  return (
    <AppLink
      href={routes.home}
      aria-label={`${siteConfig.name} home`}
      className="flex items-center gap-2.5 rounded-control xl:gap-3"
    >
      {markSrc ? (
        <Image
          src={markSrc}
          alt=""
          width={170}
          height={136}
          loading="eager"
          className="h-11 w-auto md:h-12 xl:h-14"
        />
      ) : null}
      <span className="flex flex-col">
        <span className="whitespace-nowrap text-title-medium font-bold uppercase leading-tight tracking-wide text-primary-strong xl:text-title-large xl:font-bold xl:leading-tight">
          Arkelon Nexus
        </span>
        <span className="whitespace-nowrap text-label-medium font-normal text-body xl:text-body-small">
          Precision Without Limits
        </span>
      </span>
    </AppLink>
  );
}
