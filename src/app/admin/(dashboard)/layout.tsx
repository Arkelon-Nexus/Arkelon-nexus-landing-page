import { ExternalLink, FileText, LogOut, Plus, Users } from 'lucide-react';
import { type ReactNode } from 'react';

import { SiteLogo } from '@/components/layout/site-logo';
import { AppLink } from '@/components/ui/app-link';
import { Container } from '@/components/ui/container';
import { logoutAction } from '@/lib/auth/actions';
import { requireAdmin } from '@/lib/auth/session';

const navLinkClassName =
  'inline-flex items-center gap-2 rounded-control px-3 py-2 text-label-large text-heading transition-colors duration-fast hover:bg-secondary';

/** Signed-in admin frame. Every page below also checks the session itself. */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();

  return (
    <>
      <header className="border-b border-border bg-surface">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-3">
          <AppLink href="/admin" className="flex items-center gap-3 rounded-control">
            <SiteLogo eager className="h-12 w-12" />
            <span className="text-title-medium text-heading">Blog admin</span>
          </AppLink>
          <nav aria-label="Admin" className="flex flex-wrap items-center gap-1">
            <AppLink href="/admin" className={navLinkClassName}>
              <FileText aria-hidden="true" className="size-4" />
              Posts
            </AppLink>
            <AppLink href="/admin/posts/new" className={navLinkClassName}>
              <Plus aria-hidden="true" className="size-4" />
              New post
            </AppLink>
            <AppLink href="/admin/admins" className={navLinkClassName}>
              <Users aria-hidden="true" className="size-4" />
              Admins
            </AppLink>
            <a href="/blog" target="_blank" rel="noopener" className={navLinkClassName}>
              <ExternalLink aria-hidden="true" className="size-4" />
              View blog
            </a>
            <form action={logoutAction}>
              <button type="submit" className={navLinkClassName}>
                <LogOut aria-hidden="true" className="size-4" />
                Sign out
                <span className="sr-only">({admin.name})</span>
              </button>
            </form>
          </nav>
        </Container>
      </header>
      <main className="flex-1 py-10">
        <Container>{children}</Container>
      </main>
    </>
  );
}
