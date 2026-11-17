import Link from 'next/link';
import { type ComponentProps } from 'react';

import { getLinkKind } from '@/utils/url';

export type AppLinkProps = Omit<ComponentProps<'a'>, 'href'> & {
  href: string;
};

/**
 * Single link primitive for the whole app.
 * Internal routes use `next/link` (prefetching, client navigation); external
 * URLs open in a new tab with safe `rel` and an accessible hint; `mailto:` /
 * `tel:` links render a plain anchor.
 */
export function AppLink({ href, children, ...props }: AppLinkProps) {
  const kind = getLinkKind(href);

  if (kind === 'internal') {
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  }

  if (kind === 'external') {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }

  return (
    <a href={href} {...props}>
      {children}
    </a>
  );
}
