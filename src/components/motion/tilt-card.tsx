'use client';

import { m, useReducedMotion, useSpring } from 'framer-motion';
import { type PointerEvent, type ReactNode } from 'react';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees. */
  maxTilt?: number;
}

const SPRING = { stiffness: 220, damping: 18, mass: 0.6 };

/**
 * Tilts its content in 3D towards the mouse pointer. Mouse-only (touch scrolling
 * is untouched) and disabled for reduced motion. Spring-driven motion values,
 * so pointer moves never trigger React re-renders.
 */
export function TiltCard({ children, className, maxTilt = 7 }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (prefersReducedMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width - 0.5;
    const relativeY = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateY.set(relativeX * maxTilt * 2);
    rotateX.set(-relativeY * maxTilt * 2);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <m.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      {children}
    </m.div>
  );
}
