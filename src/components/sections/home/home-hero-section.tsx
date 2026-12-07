import { siteConfig } from '@/config/site';
import { homeHeroSlides } from '@/content/media';
import { resolveAssetSrc } from '@/lib/assets';

import { HeroSlideshow, type HeroSlide } from './hero-slideshow';

/** Home hero: a slideshow of designed banners (their headlines are part of the artwork). */
export function HomeHeroSection() {
  const slides = homeHeroSlides.flatMap((slide): HeroSlide[] => {
    const src = resolveAssetSrc(slide.src);
    return src ? [{ src, alt: slide.alt }] : [];
  });

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      data-surface="inverse"
      className="relative bg-background-inverse"
    >
      <h1 className="sr-only">
        {siteConfig.name}: {siteConfig.tagline}
      </h1>
      <HeroSlideshow slides={slides} />
    </section>
  );
}
