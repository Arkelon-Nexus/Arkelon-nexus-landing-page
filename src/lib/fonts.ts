import { Roboto } from 'next/font/google';

/**
 * Roboto, the typeface of the Material Design 3 type scale used by the design.
 * Self-hosted by next/font; exposed as `--font-sans` for Tailwind's `font-sans`.
 * Italic is included for the hero tagline.
 */
export const fontSans = Roboto({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-sans',
});

export const fontVariables = fontSans.variable;
