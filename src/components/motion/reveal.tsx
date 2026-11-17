'use client';

import { m, type TargetAndTransition, type Transition } from 'framer-motion';
import { type ReactNode } from 'react';

/** Where the element enters from as it scrolls into view. */
export type RevealFrom = 'bottom' | 'top' | 'left' | 'right' | 'zoom' | 'fade';

const BLUR = 'blur(6px)';

const hiddenStates: Record<RevealFrom, TargetAndTransition> = {
  bottom: { opacity: 0, y: 64, filter: BLUR },
  top: { opacity: 0, y: -64, filter: BLUR },
  left: { opacity: 0, x: -96, filter: BLUR },
  right: { opacity: 0, x: 96, filter: BLUR },
  zoom: { opacity: 0, scale: 0.88, filter: BLUR },
  fade: { opacity: 0, filter: BLUR },
};

const visibleState: TargetAndTransition = { opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' };

/** Movement settles on a spring; opacity and blur use a short tween so they never overshoot. */
function revealTransition(delay: number): Transition {
  return {
    type: 'spring',
    stiffness: 70,
    damping: 17,
    mass: 0.9,
    delay,
    opacity: { duration: 0.6, ease: 'easeOut', delay },
    filter: { duration: 0.7, ease: 'easeOut', delay },
  };
}

interface RevealProps {
  children: ReactNode;
  from?: RevealFrom;
  /** Seconds; use small steps (0.08–0.15) to stagger siblings. */
  delay?: number;
  /** Render as a list item when wrapping `<li>` content in a list. */
  as?: 'div' | 'li';
  className?: string;
  /** Fraction of the element that must be visible before it animates. */
  amount?: number;
}

/**
 * Scroll-triggered entrance. Replays every time the element re-enters the
 * viewport (and resets when it leaves). Server-rendered children pass straight
 * through, so only this thin wrapper is client code.
 */
export function Reveal({
  children,
  from = 'bottom',
  delay = 0,
  as = 'div',
  className,
  amount = 0.2,
}: RevealProps) {
  const motionProps = {
    className,
    initial: hiddenStates[from],
    whileInView: visibleState,
    viewport: { once: false, amount },
    transition: revealTransition(delay),
  };

  return as === 'li' ? (
    <m.li {...motionProps}>{children}</m.li>
  ) : (
    <m.div {...motionProps}>{children}</m.div>
  );
}
