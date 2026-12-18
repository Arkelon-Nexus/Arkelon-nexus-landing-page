import { clsx } from 'clsx';
import { type ReactNode } from 'react';

interface ProseProps {
  paragraphs: readonly string[];
  /** Inline content appended to the last paragraph, e.g. a "Read more" link. */
  trailing?: ReactNode;
  className?: string;
}

/**
 * Body copy blocks. Justified as in the design from `md` up only; justified text on
 * narrow screens produces large word gaps.
 */
export function Prose({ paragraphs, trailing, className }: ProseProps) {
  return (
    <div className={clsx('space-y-6 text-body-large text-body md:text-justify', className)}>
      {paragraphs.map((paragraph, index) => (
        <p key={paragraph}>
          {paragraph}
          {trailing && index === paragraphs.length - 1 ? <> {trailing}</> : null}
        </p>
      ))}
    </div>
  );
}
