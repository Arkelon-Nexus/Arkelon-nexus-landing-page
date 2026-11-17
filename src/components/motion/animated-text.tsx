'use client';

import { m, type Variants } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  /** Seconds before the first word starts. */
  delay?: number;
  /** Seconds between words. */
  stagger?: number;
}

const wordVariants: Variants = {
  hidden: { y: '110%', rotate: 4 },
  visible: { y: '0%', rotate: 0, transition: { type: 'spring', stiffness: 90, damping: 15 } },
};

/**
 * Word-by-word rise from behind a mask, replayed whenever the text re-enters the
 * viewport. Renders inline inside the caller's heading element, so semantics stay
 * with the heading; real spaces between words keep the text readable to assistive
 * technology and allow natural wrapping.
 */
export function AnimatedText({ text, delay = 0, stagger = 0.07 }: AnimatedTextProps) {
  const words = text.split(' ');

  return (
    <m.span
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.6 }}
      variants={{ visible: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-1 align-bottom">
            <m.span className="inline-block origin-bottom-left" variants={wordVariants}>
              {word}
            </m.span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </m.span>
  );
}
