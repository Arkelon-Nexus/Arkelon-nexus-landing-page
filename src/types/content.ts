export interface ServiceLink {
  label: string;
  href: string;
}

export interface Service {
  /** Anchor id on the Services page (/services#<slug>); never rename. */
  slug: string;
  title: string;
  /** One-line value statement under the Services page heading. */
  tagline: string;
  /** Describes the service photo (used where the photo carries meaning). */
  imageAlt: string;
  description: string;
  /** Short teaser for the home service cards (ends with "… Learn more"). */
  summary: string;
  /** "What we offer" bullet list on the Services page. */
  highlights: readonly string[];
  /** "Typical deliverables" sentence on the Services page. */
  deliverables: string;
  /** The service's main call to action. */
  cta: ServiceLink;
  /** Optional secondary links shown after the call to action. */
  related?: readonly ServiceLink[];
}

export interface Project {
  title: string;
  client: string;
  location: string;
  period: string;
  role: string;
}

export interface CoreValue {
  letter: string;
  title: string;
  description: string;
}

export interface TeamMember {
  slug: string;
  name: string;
  /** Post-nominal qualifications, shown separately from the name. */
  credentials: string;
  role: string;
  /** One-line scope of contribution. */
  summary: string;
  /** Optional longer profile, shown in an expandable panel. */
  bio?: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
}

export interface ProductCategory {
  slug: string;
  /** Label on the products hub card. */
  title: string;
  /** Heading on the category page (may differ, e.g. "Precision Agriculture"). */
  heading: string;
  productSlugs: readonly string[];
}

export interface ProductSpecRow {
  label: string;
  /** One or more lines of value text. */
  values: readonly string[];
}

export interface ProductSpecSection {
  title: string;
  rows: readonly ProductSpecRow[];
}
