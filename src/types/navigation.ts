/** A single navigable destination: an in-page anchor, internal route or external URL. */
export interface NavLink {
  label: string;
  href: string;
  /** A file to download rather than a page; shown only once the file exists in /public. */
  download?: boolean;
  /** Icon shown before the label (main navigation). */
  icon?: 'phone';
}

/** A titled group of links, as rendered in multi-column footers. */
export interface NavLinkGroup {
  title: string;
  links: readonly NavLink[];
}
