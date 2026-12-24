'use client';

import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';

import { AppLink } from '@/components/ui/app-link';
import type { NavLink } from '@/types/navigation';
import { isActivePath } from '@/utils/navigation';

import { NavLinkIcon } from './nav-link-icon';

interface DesktopNavigationProps {
  items: readonly NavLink[];
}

const linkBaseClassName =
  'flex items-center gap-2 whitespace-nowrap rounded-control px-2 py-2 text-body-medium transition-colors duration-fast xl:px-2.5 2xl:px-3 2xl:py-2.5 2xl:text-body-large 3xl:px-4 3xl:py-3 3xl:text-nav-wide';

/**
 * Large-screen navigation (lg and up; the mobile menu covers smaller widths): the
 * middle and right parts of the header. The main links spread evenly across the
 * space beside the logo; the link with an icon (Contact Us) sits on its own at the
 * right, icon after the label. Client-side only to read the current path.
 */
export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();
  const mainLinks = items.filter((item) => !item.icon);
  const actionLinks = items.filter((item) => item.icon);

  return (
    <nav
      aria-label="Main"
      className="hidden flex-1 items-center gap-4 lg:flex lg:pl-4 xl:gap-8 xl:pl-10 2xl:gap-10 2xl:pl-16 3xl:gap-12"
    >
      {/* Main links */}
      <div className="flex-1">
        <ul className="flex items-center justify-between">
          {mainLinks.map((item) => {
            const isActive = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    linkBaseClassName,
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-nav hover:bg-secondary hover:text-primary',
                  )}
                >
                  {item.label}
                </AppLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Contact Us */}
      <div className="shrink-0">
        <ul className="flex items-center gap-2">
          {actionLinks.map((item) => {
            const isActive = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <AppLink
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={clsx(
                    linkBaseClassName,
                    'border border-primary',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-primary hover:bg-primary hover:text-primary-foreground',
                  )}
                >
                  {item.label}
                  <NavLinkIcon icon={item.icon} />
                </AppLink>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
