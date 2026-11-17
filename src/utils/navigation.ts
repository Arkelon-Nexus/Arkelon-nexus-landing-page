/**
 * Whether a nav item should be marked current for the given pathname.
 * `/` only matches exactly; other items also match their nested routes
 * (e.g. `/products` is active on `/products/geospatial`).
 */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}
