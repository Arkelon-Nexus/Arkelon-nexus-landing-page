'use client';

import { m, useReducedMotion, type Variants } from 'framer-motion';
import { type ReactNode } from 'react';

type WipeFrom = 'left' | 'right' | 'bottom';

const hiddenClip: Record<WipeFrom, string> = {
  left: 'inset(0% 100% 0% 0%)',
  right: 'inset(0% 0% 0% 100%)',
  bottom: 'inset(100% 0% 0% 0%)',
};

const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

interface ImageRevealProps {
  children: ReactNode;
  /** Edge the wipe starts from. */
  from?: WipeFrom;
  delay?: number;
  className?: string;
}

/**
 * Curtain-wipe reveal for images: a clip-path uncovers the frame while the image
 * eases back from a slight zoom. Replays on every entry; static for reduced motion.
 *
 * Visibility is observed on an unclipped outer wrapper: an element that is fully
 * clipped (the starting state) is never reported as intersecting by the browser.
 */
export function ImageReveal({ children, from = 'left', delay = 0, className }: ImageRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return <div className={className}>{children}</div>;

  const curtain: Variants = {
    hidden: { clipPath: hiddenClip[from] },
    visible: {
      clipPath: 'inset(0% 0% 0% 0%)',
      transition: { duration: 1.1, ease: EASE_IN_OUT, delay },
    },
  };
  const settle: Variants = {
    hidden: { scale: 1.18 },
    visible: { scale: 1, transition: { duration: 1.4, ease: EASE_IN_OUT, delay } },
  };

  return (
    <m.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.3 }}>
      <m.div className={className} variants={curtain}>
        <m.div variants={settle}>{children}</m.div>
      </m.div>
    </m.div>
  );
}
