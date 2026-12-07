'use client';

import { clsx } from 'clsx';
import { useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import Image from 'next/image';
import {
  type FocusEvent,
  type KeyboardEvent,
  type TouchEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

export interface HeroSlide {
  src: string;
  alt: string;
}

interface HeroSlideshowProps {
  slides: readonly HeroSlide[];
}

const SWIPE_THRESHOLD_PX = 40;

const controlClassName =
  'flex items-center justify-center rounded-full bg-media-control text-white backdrop-blur-sm transition-colors duration-fast hover:bg-media-control-hover';

/**
 * Cross-fading slideshow with a slow zoom on the active slide.
 *
 * Timing lives in CSS: the active dot's progress bar runs `animate-slide-progress`
 * and the slide advances when that animation ends, so pausing is just pausing the
 * bar. Each slide holds for 8s (time to read its headline and strapline); a manual
 * change restarts the full interval. Autoplay holds while the slideshow is hovered,
 * focused, scrolled out of view or in a background tab, can be paused with the
 * button (WCAG 2.2.2), and is off by default for visitors who prefer reduced motion.
 */
export function HeroSlideshow({ slides }: HeroSlideshowProps) {
  const count = slides.length;
  const [active, setActive] = useState(0);
  const [autoplayChoice, setAutoplayChoice] = useState<boolean | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Hold the slide while nobody can see it: scrolled mostly out of view or tab hidden.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsOnScreen(Boolean(entry?.isIntersecting)),
      { threshold: 0.5 },
    );
    observer.observe(root);
    const onVisibilityChange = () => setIsTabVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const autoplay = autoplayChoice ?? !prefersReducedMotion;
  const isRunning = autoplay && !isHovered && !hasFocus && isOnScreen && isTabVisible && count > 1;

  const goTo = (index: number) => setActive((index + count) % count);
  const next = () => goTo(active + 1);
  const previous = () => goTo(active - 1);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') next();
    else if (event.key === 'ArrowLeft') previous();
    else return;
    event.preventDefault();
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
  };

  const handleTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent) => {
    const start = touchStartX.current;
    const end = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (start === null || end === undefined || Math.abs(end - start) < SWIPE_THRESHOLD_PX) return;
    if (end < start) next();
    else previous();
  };

  if (count === 0) return null;

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setHasFocus(true)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative aspect-hero-slide w-full overflow-hidden"
        aria-live={autoplay ? 'off' : 'polite'}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((slide, index) => {
          const isActive = index === active;
          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={!isActive}
              className={clsx(
                'absolute inset-0 transition-opacity duration-slide ease-standard',
                isActive ? 'z-10 opacity-100' : 'opacity-0',
              )}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={index === 0}
                className={clsx(
                  'object-cover transition-transform duration-ken-burns ease-out motion-reduce:transition-none',
                  isActive ? 'scale-[1.03]' : 'scale-100',
                )}
              />
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={previous}
            aria-label="Previous slide"
            className={clsx(
              controlClassName,
              'absolute left-4 top-1/2 z-20 hidden size-11 -translate-y-1/2 md:flex',
            )}
          >
            <ChevronLeft aria-hidden="true" className="size-6" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className={clsx(
              controlClassName,
              'absolute right-4 top-1/2 z-20 hidden size-11 -translate-y-1/2 md:flex',
            )}
          >
            <ChevronRight aria-hidden="true" className="size-6" />
          </button>

          <div className="absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-2 md:bottom-5">
            <button
              type="button"
              onClick={() => setAutoplayChoice(!autoplay)}
              aria-label={autoplay ? 'Pause slideshow' : 'Play slideshow'}
              className={clsx(controlClassName, 'size-6 md:size-8')}
            >
              {autoplay ? (
                <Pause aria-hidden="true" className="size-3 md:size-4" />
              ) : (
                <Play aria-hidden="true" className="size-3 md:size-4" />
              )}
            </button>
            <div className={clsx(controlClassName, 'gap-0.5 px-2')}>
              {slides.map((slide, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => goTo(index)}
                    aria-label={`Show slide ${index + 1} of ${count}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="flex h-6 items-center px-0.5 md:h-8 md:px-1"
                  >
                    <span
                      className={clsx(
                        'relative block h-1.5 overflow-hidden rounded-full transition-all duration-base ease-standard md:h-2',
                        isActive ? 'w-6 bg-white/40 md:w-8' : 'w-2 bg-white/60 hover:bg-white',
                      )}
                    >
                      {isActive ? (
                        <span
                          // Remount per slide so the bar (and the timer) restarts.
                          key={active}
                          aria-hidden="true"
                          onAnimationEnd={next}
                          className={clsx(
                            'absolute inset-0 origin-left rounded-full bg-white',
                            autoplay ? 'animate-slide-progress' : 'scale-x-100',
                            !isRunning && '[animation-play-state:paused]',
                          )}
                        />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
