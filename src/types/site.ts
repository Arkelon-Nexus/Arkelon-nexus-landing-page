export interface SiteConfig {
  /** Registered company name, used in titles, metadata and the copyright line. */
  name: string;
  /** Company registration (RC) number, shown in the copyright line. */
  rcNumber: string;
  /** Brand tagline shown on the logo and hero. */
  tagline: string;
  /** Default meta description. */
  description: string;
  /** Home page document title (used as-is, without the " | name" suffix). */
  homeTitle: string;
  /** Default share image for Open Graph / X cards (1200 × 630, in /public). */
  shareImage: { src: string; alt: string; width: number; height: number };
  /** Absolute origin of the deployed site, without a trailing slash. */
  url: string;
  /** Open Graph locale, e.g. `en_US`. */
  locale: string;
}
