'use client';

import { clsx } from 'clsx';
import { usePathname } from 'next/navigation';

import { AppLink } from '@/components/ui/app-link';
import type { NavLink } from '@/types/navigation';
import { isActivePath } from '@/utils/navigation';

interface DesktopNavigationProps {
  items: readonly NavLink[];
}

/** Primary navigation for large screens. Client-side only to read the current path. */
export function DesktopNavigation({ items }: DesktopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden lg:block">
      <ul className="flex items-center gap-1 xl:gap-4">
        {items.map((item) => {
          const isActive = isActivePath(pathname, item.href);
          return (
            <li key={item.href}>
              <AppLink
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'block rounded-control px-3 py-2.5 text-body-large transition-colors duration-fast',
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
    </nav>
  );
}
