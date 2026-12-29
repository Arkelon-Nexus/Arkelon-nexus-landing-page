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
  'flex items-center gap-1.5 whitespace-nowrap rounded-control px-2 py-1.5 text-body-medium transition-colors duration-fast xl:px-2.5 2xl:py-2 3xl:px-3 3xl:text-body-large';

/**
 * Large-screen navigation (lg and up; the mobile menu covers smaller widths): the
 * middle and right parts of the header. The logo sits at the far left; the main links
 * form one compact group aligned to the right, directly beside the link with an icon
 * (Contact Us, icon after the label), so the whole navigation reads as one unit. Client-side only to read the current path.
 */
export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();
  const mainLinks = items.filter((item) => !item.icon);
  const actionLinks = items.filter((item) => item.icon);

  return (
    <nav
      aria-label="Main"
      className="hidden flex-1 items-center gap-2 lg:flex lg:pl-4 xl:gap-3 3xl:gap-4"
    >
      {/* Main links */}
      <div className="flex-1">
        <ul className="flex items-center justify-end gap-1 xl:gap-2 3xl:gap-3">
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
