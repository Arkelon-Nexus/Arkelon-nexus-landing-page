export interface Service {
  slug: string;
  title: string;
  /** Describes the service photo (used where the photo carries meaning). */
  imageAlt: string;
  description: string;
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
  role: string;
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
