import type { Metadata } from 'next';
import { type ReactNode } from 'react';

export const metadata: Metadata = {
  title: { default: 'Blog admin', template: '%s | Blog admin' },
  robots: { index: false, follow: false },
};

/** Admin area shell: separate from the public site chrome and never indexed. */
export default function AdminRootLayout({ children }: { children: ReactNode }) {
  return <div className="flex min-h-dvh flex-col bg-background-subtle">{children}</div>;
}
