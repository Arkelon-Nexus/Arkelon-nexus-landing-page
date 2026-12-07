import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/container';
import { Section } from '@/components/ui/section';
import { SectionHeading } from '@/components/ui/section-heading';
import { type LinkedMedia, partners } from '@/content/media';

import { LinkedMediaItem } from '../shared/linked-media-item';

// One "lap" repeats the logos so it is wider than the widest screen; the track holds
// two identical laps and slides by exactly one lap (-50%) for a seamless loop.
const REPEATS_PER_LAP = 3;
const lap: readonly LinkedMedia[] = Array.from({ length: REPEATS_PER_LAP }, () => partners).flat();

const logoSize = 'h-24 w-36 sm:h-28 sm:w-44';

function MarqueeLap({ duplicate = false }: { duplicate?: boolean }) {
  return (
    // The duplicate lap is decorative: hidden from assistive tech and the tab order.
    <ul
      aria-hidden={duplicate || undefined}
      inert={duplicate}
      className="flex shrink-0 items-center"
    >
      {lap.map((partner, index) => {
        // Only the first set of logos is exposed; repeats exist purely for the loop.
        const isRepeat = !duplicate && index >= partners.length;
        return (
          <li
            key={`${partner.slug}-${index}`}
            aria-hidden={isRepeat || undefined}
            inert={isRepeat}
            className="px-8 sm:px-12"
          >
            <LinkedMediaItem item={partner} sizes="200px" className={logoSize} />
          </li>
        );
      })}
    </ul>
  );
}

// Below this many logos a scrolling marquee looks repetitive; show a static row.
const MIN_LOGOS_FOR_MARQUEE = 3;

/**
 * Partner logos as an endless slideshow: a CSS marquee (no JavaScript) that pauses
 * on hover and keyboard focus. With reduced motion, or with only a few partners, a
 * static row is shown instead.
 */
export function PartnersSection() {
  if (partners.length < MIN_LOGOS_FOR_MARQUEE) {
    return (
      <Section spacing="lg" aria-labelledby="partners-title">
        <Container>
          <Reveal from="left">
            <SectionHeading id="partners-title" title="Our Partner" />
          </Reveal>
          <Reveal from="bottom" className="mt-12 lg:mt-16">
            <ul className="flex flex-wrap items-center gap-10">
              {partners.map((partner) => (
                <li key={partner.slug}>
                  <LinkedMediaItem item={partner} sizes="200px" className={logoSize} />
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </Section>
    );
  }

  return (
    <Section spacing="lg" aria-labelledby="partners-title">
      <Container>
        <Reveal from="left">
          <SectionHeading id="partners-title" title="Our Partner" />
        </Reveal>
      </Container>

      <Reveal from="fade" className="relative mt-12 overflow-hidden lg:mt-16">
        <div className="flex w-max animate-marquee focus-within:paused hover:paused motion-reduce:hidden">
          <MarqueeLap />
          <MarqueeLap duplicate />
        </div>

        <ul className="hidden flex-wrap items-center justify-center gap-10 motion-reduce:flex">
          {partners.map((partner) => (
            <li key={partner.slug}>
              <LinkedMediaItem item={partner} sizes="200px" className={logoSize} />
            </li>
          ))}
        </ul>

        {/* Soft fade at both edges. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent sm:w-32"
        />
      </Reveal>
    </Section>
  );
}
