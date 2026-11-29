import { type ReactNode } from 'react';

import { SiteLogo } from '@/components/layout/site-logo';

interface AuthCardProps {
  title: string;
  description: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

/** Centred card shared by sign-in, setup, invitation and password-reset pages. */
export function AuthCard({ title, description, children, footer }: AuthCardProps) {
  return (
    <main className="flex flex-1 items-center justify-center px-gutter py-section">
      <div className="w-full max-w-md rounded-card bg-surface p-8 shadow-raised sm:p-10">
        <SiteLogo eager className="mx-auto h-20 w-20" />
        <h1 className="mt-6 text-center text-headline-small text-heading">{title}</h1>
        <p className="mt-2 text-center text-body-medium text-muted">{description}</p>
        <div className="mt-8">{children}</div>
        {footer ? (
          <div className="mt-6 space-y-2 text-center text-body-medium text-muted">{footer}</div>
        ) : null}
      </div>
    </main>
  );
}

/** A boxed notice in place of a form (e.g. "link expired", "database not connected"). */
export function AuthNotice({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-control bg-secondary p-4 text-body-medium text-body">
      {children}
    </p>
  );
}

export const authLinkClassName = 'text-primary underline-offset-4 hover:underline';
