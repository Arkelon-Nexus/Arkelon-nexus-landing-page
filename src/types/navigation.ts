/** A single navigable destination: an in-page anchor, internal route or external URL. */
export interface NavLink {
  label: string;
  href: string;
}

/** A titled group of links, as rendered in multi-column footers. */
export interface NavLinkGroup {
  title: string;
  links: readonly NavLink[];
}
