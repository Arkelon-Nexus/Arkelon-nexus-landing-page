import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { AuthCard, authLinkClassName, AuthNotice } from '@/components/admin/auth-card';
import { LoginForm } from '@/components/admin/login-form';
import { isDatabaseConfigured } from '@/db/client';
import { getCurrentAdmin } from '@/lib/auth/session';
import { countAdmins } from '@/lib/auth/tokens';

export const metadata: Metadata = { title: 'Sign in' };

export default async function AdminLoginPage() {
  // Always render at request time: the database and session state are runtime facts.
  await connection();
  const databaseReady = isDatabaseConfigured();
  if (databaseReady && (await getCurrentAdmin())) redirect('/admin');
  const needsSetup = databaseReady && (await countAdmins()) === 0;

  return (
    <AuthCard
      title="Blog admin"
      description="Sign in to write and publish articles."
      footer={
        databaseReady ? (
          <>
            <p>
              <Link href="/admin/forgot-password" className={authLinkClassName}>
                Forgot your password?
              </Link>
            </p>
            {needsSetup ? (
              <p>
                No admin account yet?{' '}
                <Link href="/admin/setup" className={authLinkClassName}>
                  Set up the owner account
                </Link>
              </p>
            ) : null}
          </>
        ) : undefined
      }
    >
      {databaseReady ? (
        <LoginForm />
      ) : (
        <AuthNotice>
          The database is not connected yet. Set <code>DATABASE_URL</code> as described in the
          README, then reload this page.
        </AuthNotice>
      )}
    </AuthCard>
  );
}
