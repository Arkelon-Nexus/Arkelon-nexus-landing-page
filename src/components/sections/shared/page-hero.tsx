import { clsx } from 'clsx';
import { type ReactNode } from 'react';

import { AnimatedText } from '@/components/motion/animated-text';
import { HeroParallaxContent, HeroParallaxLayer } from '@/components/motion/hero-parallax';
import { ScrollCue } from '@/components/motion/scroll-cue';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { MediaFrame } from '@/components/ui/media-frame';
import type { ImageAsset } from '@/types/media';

type HeroSize = 'home' | 'page' | 'short' | 'band';

interface PageHeroProps {
  title: string;
  /** Background photo; without one the hero uses the brand gradient band. */
  image?: ImageAsset;
  /** `home` is the taller landing hero; `page` is used by inner pages; `band` is a compact header. */
  size?: HeroSize;
  /** Anchor of the next section; renders an animated "scroll down" cue. */
  scrollCueHref?: string;
  /** Trail above the title, ending at the current page (rendered unlinked). */
  breadcrumbs?: readonly { label: string; href?: string }[];
  /**
   * Darken the photo for text contrast. `strong` suits busy images (slides, flyers);
   * turn off for artwork that already has an overlay.
   */
  scrim?: boolean | 'strong';
  /** Extra content under the title (tagline, call to action). */
  children?: ReactNode;
}

const sizeClasses: Record<HeroSize, string> = {
  home: 'min-h-hero-compact lg:min-h-hero-home',
  page: 'min-h-hero-compact lg:min-h-hero-page',
  short: 'min-h-hero-compact lg:min-h-hero-short',
  band: 'py-section lg:py-section-lg',
};

/**
 * Full-bleed photographic hero with the page's `h1`. The photo settles with a slow
 * zoom and scrolls at a slower rate than the page (parallax); the title rises in
 * word by word and the copy drifts away as the hero scrolls out.
 */
export function PageHero({
  title,
  image,
  size = 'page',
  scrollCueHref,
  breadcrumbs,
  scrim = true,
  children,
}: PageHeroProps) {
  return (
    <section
      data-surface="inverse"
      className={clsx('relative isolate flex items-center overflow-hidden', sizeClasses[size])}
    >
      {image ? (
        <HeroParallaxLayer>
          <MediaFrame
            image={image}
            sizes="100vw"
            decorative
            eager
            placeholderTone="dark"
            layout="fill"
            imageClassName="motion-safe:animate-hero-zoom"
          />
          {scrim ? (
            <div
              aria-hidden="true"
              className={clsx(
                'absolute inset-0',
                scrim === 'strong' ? 'bg-hero-scrim-strong' : 'bg-hero-scrim',
              )}
            />
          ) : null}
        </HeroParallaxLayer>
      ) : (
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-brand-band" />
      )}

      <Container className="py-section">
        <HeroParallaxContent>
          {breadcrumbs ? (
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-body-medium text-body-inverse">
                {breadcrumbs.map((crumb, index) => (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {crumb.href ? (
                      <AppLink href={crumb.href} className="hover:underline">
                        {crumb.label}
                      </AppLink>
                    ) : (
                      <span aria-current="page">{crumb.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          <h1 className="max-w-xl text-wrap text-display-small font-bold text-heading-inverse md:text-display-medium md:font-bold lg:text-display-large lg:font-bold">
            <AnimatedText text={title} delay={0.15} stagger={0.09} />
          </h1>
          {children}
        </HeroParallaxContent>
      </Container>

      {scrollCueHref ? <ScrollCue href={scrollCueHref} label="Scroll to the next section" /> : null}
    </section>
  );
}
