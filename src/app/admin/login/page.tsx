import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { LoginForm } from '@/components/admin/login-form';
import { SiteLogo } from '@/components/layout/site-logo';
import { isDatabaseConfigured } from '@/db/client';
import { getCurrentAdmin } from '@/lib/auth/session';

export const metadata: Metadata = { title: 'Sign in' };

export default async function AdminLoginPage() {
  // Always render at request time: the database and session state are runtime facts.
  await connection();
  const databaseReady = isDatabaseConfigured();
  if (databaseReady && (await getCurrentAdmin())) redirect('/admin');

  return (
    <main className="flex flex-1 items-center justify-center px-gutter py-section">
      <div className="w-full max-w-md rounded-card bg-surface p-8 shadow-raised sm:p-10">
        <SiteLogo eager className="mx-auto h-20 w-20" />
        <h1 className="mt-6 text-center text-headline-small text-heading">Blog admin</h1>
        <p className="mt-2 text-center text-body-medium text-muted">
          Sign in to write and publish articles.
        </p>
        <div className="mt-8">
          {databaseReady ? (
            <LoginForm />
          ) : (
            <p role="alert" className="rounded-control bg-secondary p-4 text-body-medium text-body">
              The database is not connected yet. Set <code>DATABASE_URL</code> as described in the
              README, then reload this page.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
