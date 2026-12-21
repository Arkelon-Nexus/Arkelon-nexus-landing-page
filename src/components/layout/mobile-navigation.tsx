'use client';

import { clsx } from 'clsx';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useId, useRef, useState } from 'react';

import { AppLink } from '@/components/ui/app-link';
import type { NavLink } from '@/types/navigation';
import { isActivePath } from '@/utils/navigation';

import { NavLinkIcon } from './nav-link-icon';

interface MobileNavigationProps {
  items: readonly NavLink[];
}

/**
 * Disclosure-style menu for small screens: owns open/closed state, Escape-to-close
 * and focus return, and marks the current page.
 */
export function MobileNavigation({ items }: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const pathname = usePathname();

  // Subscribing to a document-level key event is a genuine side effect, so useEffect is appropriate.
  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      toggleRef.current?.focus();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (items.length === 0) return null;

  const closeMenu = () => setIsOpen(false);
  const ToggleIcon = isOpen ? X : Menu;

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-control text-heading transition-colors duration-fast hover:bg-secondary"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <ToggleIcon aria-hidden="true" className="size-6" />
        <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
      </button>

      <AnimatePresence>
        {isOpen ? (
          <m.nav
            id={panelId}
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-border bg-background shadow-raised"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0, transition: { duration: 0 } }
                : { opacity: 0, y: -8 }
            }
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
          >
            <ul className="flex flex-col px-gutter py-4">
              {items.map((item) => {
                const isActive = isActivePath(pathname, item.href);
                return (
                  <li key={item.href}>
                    <AppLink
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'page' : undefined}
                      className={clsx(
                        'flex items-center gap-2 rounded-control px-3 py-3 text-body-large',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'text-heading hover:bg-secondary',
                      )}
                    >
                      {item.label}
                      <NavLinkIcon icon={item.icon} />
                    </AppLink>
                  </li>
                );
              })}
            </ul>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
