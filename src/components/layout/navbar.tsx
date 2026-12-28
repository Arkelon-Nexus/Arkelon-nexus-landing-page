import { Container } from '@/components/ui/container';
import { mainNavigation } from '@/config/navigation';

import { DesktopNavigation } from './desktop-navigation';
import { HeaderBrand } from './header-brand';
import { MobileNavigation } from './mobile-navigation';
import { TopBar } from './top-bar';

/**
 * Site header: the blue top bar, then the header row in three parts — brand | main
 * links | Contact Us. Both stay pinned to the top together on every screen size.
 */
export function Navbar() {
  return (
    <div className="sticky top-0 z-header">
      <TopBar />
      <header className="border-b border-border bg-background">
        <Container
          size="wide"
          className="flex h-nav-height-compact items-center justify-between gap-6 md:h-nav-height-md lg:h-nav-height"
        >
          <div className="shrink-0">
            <HeaderBrand />
          </div>

          <DesktopNavigation items={mainNavigation} />
          <MobileNavigation items={mainNavigation} />
        </Container>
      </header>
    </div>
  );
}
