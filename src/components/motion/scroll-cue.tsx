'use client';

import { m, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ScrollCueProps {
  /** In-page anchor of the next section, e.g. `#who-we-are`. */
  href: string;
  label: string;
}

/** Gently bobbing "scroll down" control at the foot of the home hero. */
export function ScrollCue({ href, label }: ScrollCueProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <a
      href={href}
      aria-label={label}
      className="absolute bottom-6 left-1/2 flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-border-inverse/60 text-heading-inverse transition-colors duration-base hover:bg-white/15 lg:bottom-10"
    >
      <m.span
        animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ChevronDown aria-hidden="true" className="size-6" />
      </m.span>
    </a>
  );
}
