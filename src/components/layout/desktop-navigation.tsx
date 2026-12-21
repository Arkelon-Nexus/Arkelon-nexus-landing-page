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

/**
 * Primary navigation for large screens (lg and up; the mobile menu covers smaller
 * widths). The links share the space beside the logo evenly; text and padding step
 * up from lg to xl to 2xl. Client-side only to read the current path.
 */
export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden flex-1 lg:block lg:pl-8 xl:pl-14 2xl:pl-20">
      <ul className="flex items-center justify-between">
        {items.map((item) => {
          const isActive = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <AppLink
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'flex items-center gap-2 whitespace-nowrap rounded-control px-2.5 py-2 text-body-medium transition-colors duration-fast xl:px-3 xl:py-2.5 xl:text-body-large',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-nav hover:bg-secondary hover:text-primary',
                )}
              >
                <NavLinkIcon icon={item.icon} />
                {item.label}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
