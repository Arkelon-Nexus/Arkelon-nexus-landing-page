'use client';

import { clsx } from 'clsx';
import { m } from 'framer-motion';

interface HeadingRuleProps {
  align?: 'start' | 'center';
  className?: string;
}

/** The accent bar under section headings; draws in from its anchor edge when seen. */
export function HeadingRule({ align = 'start', className }: HeadingRuleProps) {
  return (
    <m.span
      aria-hidden="true"
      className={clsx(
        'block h-1.5 w-heading-rule bg-accent',
        align === 'center' && 'mx-auto',
        className,
      )}
      style={{ originX: align === 'center' ? 0.5 : 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0, 0, 1] }}
    />
  );
}
