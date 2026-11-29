import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';

import { SetupRequestForm } from '@/components/admin/account-forms';
import { AuthCard, authLinkClassName, AuthNotice } from '@/components/admin/auth-card';
import { isDatabaseConfigured } from '@/db/client';
import { ADMIN_LOGIN_PATH, getCurrentAdmin } from '@/lib/auth/session';
import { countAdmins, maskEmail, ownerEmail } from '@/lib/auth/tokens';
import { isEmailConfigured } from '@/lib/email';

export const metadata: Metadata = { title: 'Set up admin' };

/** One-time creation of the first admin. Closes for good once any admin exists. */
export default async function AdminSetupPage() {
  await connection();
  if (!isDatabaseConfigured()) {
    return (
      <AuthCard title="Set up blog admin" description="Create the first admin account.">
        <AuthNotice>
          The database is not connected yet. Set <code>DATABASE_URL</code> as described in the
          README, then reload this page.
        </AuthNotice>
      </AuthCard>
    );
  }
  if (await getCurrentAdmin()) redirect('/admin');

  const owner = ownerEmail();
  const setupDone = (await countAdmins()) > 0;
  const signInLink = (
    <p>
      <Link href={ADMIN_LOGIN_PATH} className={authLinkClassName}>
        Back to sign in
      </Link>
    </p>
  );

  return (
    <AuthCard
      title="Set up blog admin"
      description={
        owner && !setupDone
          ? `We'll email a one-time setup link to the owner address (${maskEmail(owner)}).`
          : 'Create the first admin account.'
      }
      footer={signInLink}
    >
      {setupDone ? (
        <AuthNotice>
          Setup is complete. Sign in, or ask an existing admin to invite you from the dashboard.
        </AuthNotice>
      ) : !owner ? (
        <AuthNotice>
          Set <code>ADMIN_OWNER_EMAIL</code> on the server to the email that should become the first
          admin, then reload this page.
        </AuthNotice>
      ) : !isEmailConfigured() ? (
        <AuthNotice>
          Email is not configured. Set <code>RESEND_API_KEY</code> on the server, then reload this
          page.
        </AuthNotice>
      ) : (
        <SetupRequestForm />
      )}
    </AuthCard>
  );
}
