import { clsx } from 'clsx';
import { type ReactNode } from 'react';

import { AnimatedText } from '@/components/motion/animated-text';
import { HeadingRule } from '@/components/motion/heading-rule';

type HeadingLevel = 'h1' | 'h2' | 'h3';
type HeadingAlign = 'start' | 'center';

export interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  /** Semantic level; keep one `h1` per page. Visual size follows the level. */
  as?: HeadingLevel;
  align?: HeadingAlign;
  /** Set this and reference it from the parent `<Section aria-labelledby>`. */
  id?: string;
  /** Word-by-word entrance for string titles. Turn off where content must never be hidden. */
  animated?: boolean;
  className?: string;
}

// Desktop sizes follow the design (h2 = M3/display/medium); smaller screens step down the M3 scale.
const titleClasses: Record<HeadingLevel, string> = {
  h1: 'text-display-small md:text-display-medium lg:text-display-large',
  h2: 'text-headline-medium md:text-display-small lg:text-display-medium',
  h3: 'text-headline-small md:text-headline-medium',
};

const alignClasses: Record<HeadingAlign, string> = {
  start: 'text-left',
  center: 'mx-auto text-center',
};

/** Section title with the design's accent underline rule. */
export function SectionHeading({
  title,
  description,
  as: Heading = 'h2',
  align = 'start',
  id,
  animated = true,
  className,
}: SectionHeadingProps) {
  return (
    <div className={clsx('max-w-container-narrow', alignClasses[align], className)}>
      <Heading id={id} className={titleClasses[Heading]}>
        {animated && typeof title === 'string' ? <AnimatedText text={title} /> : title}
      </Heading>
      <HeadingRule align={align} className="mt-4 md:mt-5" />
      {description ? <p className="mt-6 text-body-large text-body md:mt-9">{description}</p> : null}
    </div>
  );
}
