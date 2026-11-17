import { clsx } from 'clsx';
import { type ComponentProps } from 'react';

type SectionSpacing = 'sm' | 'md' | 'lg';
type SectionTone = 'default' | 'subtle';

const spacingClasses: Record<SectionSpacing, string> = {
  sm: 'py-section-sm',
  md: 'py-section-sm lg:py-section',
  lg: 'py-section lg:py-section-lg',
};

const toneClasses: Record<SectionTone, string> = {
  default: 'bg-background',
  subtle: 'bg-background-subtle',
};

export type SectionProps = ComponentProps<'section'> & {
  spacing?: SectionSpacing;
  tone?: SectionTone;
};

/**
 * Landmark wrapper for a landing page section. Provides consistent vertical rhythm
 * and background tone. Pair `aria-labelledby` with the section heading's `id`.
 */
export function Section({ spacing = 'md', tone = 'default', className, ...props }: SectionProps) {
  return (
    <section className={clsx(spacingClasses[spacing], toneClasses[tone], className)} {...props} />
  );
}
