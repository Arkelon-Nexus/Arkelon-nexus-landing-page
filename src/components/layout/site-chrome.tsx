import { type ReactNode } from 'react';

import { MotionProvider } from '@/components/motion/motion-provider';
import { ScrollProgress } from '@/components/motion/scroll-progress';

import { Footer } from './footer';
import { Navbar } from './navbar';

/** Public-site frame: skip link, progress bar, header, main landmark and footer. */
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-overlay focus:rounded-control focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <MotionProvider>
        <ScrollProgress />
        <Navbar />
        {/* Clip, not hide: slide-in offsets must never create horizontal scroll. */}
        <main id="main-content" className="flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
      </MotionProvider>
    </>
  );
}
