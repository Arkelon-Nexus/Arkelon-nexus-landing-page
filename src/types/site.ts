export interface SiteConfig {
  /** Registered company name, used in titles, metadata and the copyright line. */
  name: string;
  /** Company registration (RC) number, shown in the copyright line. */
  rcNumber: string;
  /** Brand tagline shown on the logo and hero. */
  tagline: string;
  /** Default meta description. */
  description: string;
  /** Absolute origin of the deployed site, without a trailing slash. */
  url: string;
  /** Open Graph locale, e.g. `en_US`. */
  locale: string;
}
