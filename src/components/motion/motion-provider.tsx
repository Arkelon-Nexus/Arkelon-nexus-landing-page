'use client';

import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion';
import { type ReactNode } from 'react';

/**
 * Loads Framer Motion's DOM animation features once for the whole app (the `m`
 * components stay tiny), and honours the OS "reduce motion" setting: movement is
 * removed and only opacity fades remain.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
