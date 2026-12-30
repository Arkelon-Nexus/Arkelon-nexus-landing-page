import typography from '@tailwindcss/typography';
import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';
import plugin from 'tailwindcss/plugin';

/**
 * Centralised design system.
 *
 * Every visual token used by components lives here. Components must consume
 * these semantic names (`bg-primary`, `text-heading`, `py-section`, ...) rather
 * than raw values, so a rebrand only touches this file.
 *
 * Colours and layout dimensions are measured from the customer's design
 * screenshots (1440px desktop frames). Typography follows the Material Design 3
 * type scale used by the Figma file (confirmed by the client).
 */

/** Raw palette (measured from the design). Components never reference it directly. */
const palette = {
  white: '#ffffff',
  black: '#000000',
  brand: {
    blue: '#0038f2', // active nav pill
    royal: '#052eb9', // hero CTA
    bright: '#3c67f5', // heading underlines, P.R.E.C.I.S.E., form submit, team titles
    footer: '#1638a7', // footer background
    navy: '#053b75', // projects table header
    orange: '#f24e1e', // hero tagline
    green: '#00860b', // core value titles
  },
  tint: {
    blue: '#f0f3fe', // tinted section background
    blueDeep: '#ebeef7', // core value cards
    blueLine: '#c7d9f0', // projects table gridlines
    yellow: '#fef7dc', // contact icon circles
  },
  grey: {
    50: '#fbfbfb', // contact form panel
    100: '#f2f2f2', // product cards, dividers
    150: '#f0f0f0', // form fields
    300: '#d9d9d9', // team card border
    500: '#7e7e7e', // field border, contact details text
    600: '#666666', // product subtitles
    900: '#2c2c2c', // headings and body copy
  },
  red: '#dc2626',
} as const;

const config = {
  content: ['./src/**/*.{ts,tsx,mdx}'],
  theme: {
    screens: {
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      // Large desktop monitors, 1440p/ultrawide and 4K screens.
      '3xl': '1920px',
      '4xl': '2560px',
      '5xl': '3840px',
    },
    extend: {
      colors: {
        // Translucent buttons over photography (slideshow arrows, pause, dots).
        'media-control': {
          DEFAULT: 'rgb(0 0 0 / 0.38)',
          hover: 'rgb(0 0 0 / 0.6)',
        },
        primary: {
          DEFAULT: palette.brand.blue,
          hover: palette.brand.royal,
          active: palette.brand.royal,
          strong: palette.brand.royal,
          foreground: palette.white,
        },
        secondary: {
          DEFAULT: palette.tint.blue,
          hover: palette.tint.blueDeep,
          active: palette.tint.blueDeep,
          foreground: palette.grey[900],
        },
        accent: {
          DEFAULT: palette.brand.bright,
          foreground: palette.white,
          warm: palette.brand.orange,
          green: palette.brand.green,
        },
        background: {
          DEFAULT: palette.white,
          subtle: palette.tint.blue,
          inverse: palette.brand.footer,
        },
        surface: {
          DEFAULT: palette.white,
          raised: palette.grey[50],
          muted: palette.grey[100],
          tint: palette.tint.blueDeep,
          field: palette.grey[150],
          table: palette.brand.navy,
          highlight: palette.tint.yellow,
        },
        heading: {
          DEFAULT: palette.grey[900],
          inverse: palette.white,
          navy: palette.brand.navy, // projects page heading
        },
        body: {
          DEFAULT: palette.grey[900],
          inverse: palette.white,
        },
        muted: {
          DEFAULT: palette.grey[600],
          subtle: palette.grey[500],
          inverse: palette.white,
        },
        nav: palette.black,
        border: {
          DEFAULT: palette.grey[100],
          strong: palette.grey[300],
          field: palette.grey[500],
          table: palette.tint.blueLine,
          inverse: palette.white,
        },
        focus: palette.brand.blue,
        danger: palette.red,
      },

      fontFamily: {
        sans: ['var(--font-sans)', ...defaultTheme.fontFamily.sans],
      },

      // Material Design 3 type scale (the design uses M3 text styles, set in Roboto).
      // [size, { lineHeight, letterSpacing, fontWeight }]. Names mirror Figma's
      // "M3/<role>/<size>" styles, e.g. M3/display/medium → `text-display-medium`.
      // Responsive sizing is composed in components, e.g. `text-headline-medium lg:text-display-medium`.
      fontSize: {
        'display-large': [
          '3.5625rem',
          { lineHeight: '4rem', letterSpacing: '-0.015625rem', fontWeight: '400' },
        ],
        'display-medium': ['2.8125rem', { lineHeight: '3.25rem', fontWeight: '400' }],
        'display-small': ['2.25rem', { lineHeight: '2.75rem', fontWeight: '400' }],
        'headline-large': ['2rem', { lineHeight: '2.5rem', fontWeight: '400' }],
        'headline-medium': ['1.75rem', { lineHeight: '2.25rem', fontWeight: '400' }],
        'headline-small': ['1.5rem', { lineHeight: '2rem', fontWeight: '400' }],
        'title-large': ['1.375rem', { lineHeight: '1.75rem', fontWeight: '400' }],
        'title-medium': [
          '1rem',
          { lineHeight: '1.5rem', letterSpacing: '0.009375rem', fontWeight: '500' },
        ],
        'title-small': [
          '0.875rem',
          { lineHeight: '1.25rem', letterSpacing: '0.00625rem', fontWeight: '500' },
        ],
        'body-large': [
          '1rem',
          { lineHeight: '1.5rem', letterSpacing: '0.03125rem', fontWeight: '400' },
        ],
        'body-medium': [
          '0.875rem',
          { lineHeight: '1.25rem', letterSpacing: '0.015625rem', fontWeight: '400' },
        ],
        'body-small': [
          '0.75rem',
          { lineHeight: '1rem', letterSpacing: '0.025rem', fontWeight: '400' },
        ],
        'label-large': [
          '0.875rem',
          { lineHeight: '1.25rem', letterSpacing: '0.00625rem', fontWeight: '500' },
        ],
        'label-medium': [
          '0.75rem',
          { lineHeight: '1rem', letterSpacing: '0.03125rem', fontWeight: '500' },
        ],
        // Not an M3 role: product card titles measure 18px / medium in the design.
        'title-card': ['1.125rem', { lineHeight: '1.5rem', fontWeight: '500' }],
        'label-small': [
          '0.6875rem',
          { lineHeight: '1rem', letterSpacing: '0.03125rem', fontWeight: '500' },
        ],
      },

      spacing: {
        gutter: '1.25rem',
        'gutter-md': '2rem',
        'section-sm': '3.5rem',
        // Distributor banner: logo column (w-56) + gap, so the benefits align with the text.
        'distributor-offset': '16.5rem',
        section: '5rem',
        'section-lg': '9rem',
        // Header: 151px in the 1440px design; the compact value is used below `lg` (no mobile frames yet).
        // Desktop header: about 92px, per the client's 85–100px brief.
        'nav-height': '5.75rem',
        'top-bar': '2.5rem',
        'nav-height-compact': '4.5rem',
        'nav-height-md': '5rem', // tablets (md), still using the menu button
        // Hero bands measured from the design: home 765px, inner pages 562px.
        'hero-home': '47.8125rem',
        'hero-page': '35.125rem',
        // Blog hero: 419px in the design.
        'hero-short': '26.1875rem',
        // Responsive adaptation (no mobile frames): hero height on small screens.
        'hero-compact': '26rem',
        // Contact page map: 595px tall in the design.
        map: '37.1875rem',
      },

      maxWidth: {
        // 1128px content column (156px side margins at 1440px) + 2 × 32px gutters.
        container: '74.5rem',
        // Wider content column from 1920px up (the root font size also grows there).
        'container-wide': '90rem',
        'container-narrow': '48rem',
        // Industry page images are 764px wide; never upscale them.
        'industry-photo': '47.75rem',
        prose: '65ch',
      },

      borderWidth: {
        // Thick brand stripe on the left of the distributor banner (Figma).
        stripe: '1.5rem',
      },

      gridTemplateColumns: {
        // Footer: logo column | link columns.
        footer: 'auto minmax(0, 1fr)',
        // Footer link columns: Quick Link | Business Enquiries | Contact (spare width spread between them).
        'footer-links': 'repeat(3, auto)',
        // Legal pages: "On this page" list | policy text.
        legal: '14rem minmax(0, 1fr)',
        // Distributor banner: logo | text | button.
        distributor: 'auto minmax(0, 1fr)',
        // Contact details: the left column (Call / Email) holds the long addresses.
        'contact-info': 'minmax(0, 1.1fr) minmax(0, 1fr)',
        // Admin post editor: writing area | settings sidebar.
        editor: '1fr 20rem',
      },

      // `aria-invalid:` variant for form fields flagged by validation.
      aria: {
        invalid: 'invalid="true"',
      },

      // Image slot proportions, measured from the design.
      aspectRatio: {
        'hero-slide': '1440 / 765', // home hero slides (text is part of the artwork)
        'distributor-logo': '462 / 84', // Singular XYZ wordmark
        'footer-logo': '374 / 227', // footer logo
        industry: '720 / 312', // home "Industries We Serve" cards
        'industry-photo': '764 / 337', // industry page illustrative images
        // Service photos are shown whole (home tiles and the Services page).
        'service-photo': '912 / 896',
        'logo-card': '960 / 668', // home "Who Are We?" logo card
        'md-portrait': '612 / 1024', // About Us: Managing Director's portrait (mobile)
        'header-logo': '436 / 240', // horizontal header logo
        showcase: '2 / 1', // "Who we are at work" collage
        category: '4 / 3', // products hub cards
        product: '4 / 3', // product card image area
        featured: '16 / 9', // featured product banner
        'blog-card': '2 / 1', // blog card covers
      },

      width: {
        // Accent rule under section headings: 85 × 6px in the design.
        'heading-rule': '5.3125rem',
      },

      borderRadius: {
        control: '0.5rem',
        card: '1rem',
        pill: '9999px',
        // Mission / vision cards: large rounded top-right and bottom-left corners.
        leaf: '5rem',
      },

      boxShadow: {
        card: '0 1px 2px 0 rgb(15 23 42 / 0.06), 0 1px 3px 0 rgb(15 23 42 / 0.1)',
        raised: '0 10px 30px -12px rgb(15 23 42 / 0.25)',
      },

      backgroundImage: {
        // Legibility scrims for white text over photography (WCAG contrast).
        'hero-scrim':
          'linear-gradient(90deg, rgb(0 0 0 / 0.6) 0%, rgb(0 0 0 / 0.25) 55%, rgb(0 0 0 / 0) 100%)',
        // Article covers can be busy (slides, flyers), so they get a heavier, even shade.
        'hero-scrim-strong':
          'linear-gradient(90deg, rgb(0 0 0 / 0.78) 0%, rgb(0 0 0 / 0.6) 55%, rgb(0 0 0 / 0.4) 100%)',
        'tile-scrim': 'linear-gradient(180deg, rgb(0 0 0 / 0.15) 0%, rgb(0 0 0 / 0.45) 100%)',
        // Talk To Sales: the tinted band stops behind the first row of form fields.
        'form-band': `linear-gradient(180deg, ${palette.tint.blue} 0 7rem, ${palette.white} 7rem)`,
        // Brand band for headers and covers that have no photograph.
        'brand-band': `linear-gradient(135deg, ${palette.brand.footer} 0%, ${palette.brand.royal} 55%, ${palette.brand.blue} 100%)`,
      },

      // Blog article body (`prose`), mapped onto the design tokens.
      typography: {
        DEFAULT: {
          css: {
            '--tw-prose-body': palette.grey[900],
            '--tw-prose-headings': palette.grey[900],
            '--tw-prose-links': palette.brand.blue,
            '--tw-prose-bold': palette.grey[900],
            '--tw-prose-quotes': palette.grey[900],
            '--tw-prose-quote-borders': palette.brand.bright,
            '--tw-prose-bullets': palette.brand.bright,
            '--tw-prose-counters': palette.brand.bright,
            '--tw-prose-hr': palette.grey[300],
            maxWidth: 'none',
            fontSize: '1.0625rem',
            lineHeight: '1.75',
            'h2, h3, h4': { fontWeight: '500' },
            a: { textUnderlineOffset: '3px' },
            img: { borderRadius: '1rem' },
          },
        },
      },

      zIndex: {
        header: '40',
        overlay: '50',
      },

      transitionDuration: {
        fast: '150ms',
        base: '250ms',
        slow: '400ms',
        slide: '1500ms', // hero slideshow cross-fade
        'ken-burns': '6500ms', // slow zoom across the whole time a slide is shown
      },

      transitionTimingFunction: {
        standard: 'cubic-bezier(0.2, 0, 0, 1)',
        emphasized: 'cubic-bezier(0.3, 0, 0, 1)',
      },

      // Scroll reveals use Framer Motion (src/components/motion); CSS keyframes cover
      // effects that must run before hydration.
      keyframes: {
        'hero-zoom': {
          from: { transform: 'scale(1.1)' },
          to: { transform: 'scale(1)' },
        },
        'slide-progress': {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },

      animation: {
        'hero-zoom': 'hero-zoom 2.4s cubic-bezier(0.2, 0, 0, 1) both',
        marquee: 'marquee 40s linear infinite',
        // Doubles as the slideshow timer: the slide advances when this animation ends.
        'slide-progress': 'slide-progress 5s linear forwards',
      },
    },
  },
  plugins: [
    typography,
    // `paused` pauses CSS animations, e.g. `hover:paused` on the partners marquee.
    plugin(({ addUtilities }) => {
      addUtilities({ '.paused': { 'animation-play-state': 'paused' } });
    }),
  ],
} satisfies Config;

export default config;
