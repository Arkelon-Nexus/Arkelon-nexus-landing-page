import type { Metadata, Viewport } from 'next';
import { type ReactNode } from 'react';

import { siteConfig } from '@/config/site';
import { fontVariables } from '@/lib/fonts';

import './globals.css';

// Site-wide defaults. Each page adds its own title, description, canonical URL and
// Open Graph data via `createPageMetadata` (src/lib/metadata.ts).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

/** Document shell shared by the public site `(site)` and the admin dashboard `admin`. */
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth">
      <body className="flex flex-col">{children}</body>
    </html>
  );
}
