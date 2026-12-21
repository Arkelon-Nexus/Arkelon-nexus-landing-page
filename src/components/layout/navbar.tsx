import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { mainNavigation, routes } from '@/config/navigation';

import { DesktopNavigation } from './desktop-navigation';
import { MobileNavigation } from './mobile-navigation';
import { SiteLogo } from './site-logo';

/**
 * Site header in three parts inside one flex row: logo | main links | Contact Us.
 * Sticky on small screens (compact, with the menu button); static on large screens,
 * where the design's 151px header would take too much viewport.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-header border-b border-border bg-background lg:static">
      <Container className="flex h-nav-height-compact items-center justify-between gap-6 md:h-nav-height-md lg:h-nav-height">
        {/* Logo */}
        <div className="shrink-0">
          <AppLink href={routes.home} className="block rounded-control">
            <SiteLogo
              eager
              className="h-14 w-24 md:h-16 md:w-28 lg:h-logo lg:w-32 3xl:h-logo-wide 3xl:w-44"
            />
          </AppLink>
        </div>

        <DesktopNavigation items={mainNavigation} />
        <MobileNavigation items={mainNavigation} />
      </Container>
    </header>
  );
}
