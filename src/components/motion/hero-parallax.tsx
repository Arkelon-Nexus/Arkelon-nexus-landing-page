'use client';

import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { type ReactNode, useRef } from 'react';

/**
 * Hero background that scrolls slower than the page. Motion values update the
 * transform directly (no React re-renders); disabled for reduced motion.
 */
export function HeroParallaxLayer({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '35%']);

  return (
    <m.div
      ref={ref}
      className="absolute inset-0 -z-10"
      style={prefersReducedMotion ? undefined : { y }}
    >
      {children}
    </m.div>
  );
}

/**
 * Hero copy that drifts up and fades as the hero scrolls away. The effect starts only
 * once the copy reaches the top of the viewport, so taller hero copy (subheading,
 * paragraph, buttons) is fully opaque when the page loads.
 */
export function HeroParallaxContent({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <m.div ref={ref} style={prefersReducedMotion ? undefined : { y, opacity }}>
      {children}
    </m.div>
  );
}
