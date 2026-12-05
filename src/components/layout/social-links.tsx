import { clsx } from 'clsx';
import Image from 'next/image';

import { AppLink } from '@/components/ui/app-link';
import { type SocialLink, socialLinks } from '@/config/contact';
import { socialIcon } from '@/content/media';
import { resolveAssetSrc } from '@/lib/assets';

import { SocialIcon } from './social-icon';

type SocialLinksTone = 'default' | 'inverse';

interface SocialLinksProps {
  tone?: SocialLinksTone;
  className?: string;
}

const textToneClasses: Record<SocialLinksTone, string> = {
  default: 'text-heading hover:text-primary',
  inverse: 'text-heading-inverse hover:opacity-80',
};

type PublishedSocialLink = SocialLink & { href: string };

function isPublished(link: SocialLink): link is PublishedSocialLink {
  return Boolean(link.href);
}

/** Lists only the social profiles that have URLs; renders nothing until at least one does. */
export function hasPublishedSocialLinks(): boolean {
  return socialLinks.some(isPublished);
}

/**
 * Social profile links. Uses an exported brand icon from /public/icons/social when
 * present, otherwise the built-in brand glyph.
 */
export function SocialLinks({ tone = 'default', className }: SocialLinksProps) {
  const published = socialLinks.filter(isPublished);
  if (published.length === 0) return null;

  return (
    <ul className={clsx('flex flex-wrap items-center gap-6', className)}>
      {published.map((link) => {
        const iconSrc = resolveAssetSrc(socialIcon(link.platform, link.label).src);
        return (
          <li key={link.platform}>
            <AppLink
              href={link.href}
              className={clsx(
                'flex min-h-11 min-w-11 items-center justify-center rounded-control transition-opacity duration-fast',
                textToneClasses[tone],
              )}
            >
              {iconSrc ? (
                <Image src={iconSrc} alt="" width={28} height={28} />
              ) : (
                <SocialIcon platform={link.platform} className="size-6" />
              )}
              <span className="sr-only">{link.label}</span>
            </AppLink>
          </li>
        );
      })}
    </ul>
  );
}
