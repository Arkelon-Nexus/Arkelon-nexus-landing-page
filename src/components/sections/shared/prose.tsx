import { clsx } from 'clsx';

interface ProseProps {
  paragraphs: readonly string[];
  className?: string;
}

/**
 * Body copy blocks. Justified as in the design from `md` up only; justified text on
 * narrow screens produces large word gaps.
 */
export function Prose({ paragraphs, className }: ProseProps) {
  return (
    <div className={clsx('space-y-6 text-body-large text-body md:text-justify', className)}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
