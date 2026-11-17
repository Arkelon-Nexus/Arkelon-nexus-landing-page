'use client';

import { m, useScroll, useSpring } from 'framer-motion';

/** Thin accent bar across the top of the viewport showing reading progress. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-overlay h-1 origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}
