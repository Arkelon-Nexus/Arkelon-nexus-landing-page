import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';

import { AcceptInviteForm } from '@/components/admin/account-forms';
import { AuthCard, authLinkClassName, AuthNotice } from '@/components/admin/auth-card';
import { PASSWORD_MIN_LENGTH } from '@/lib/auth/password';
import { ADMIN_LOGIN_PATH } from '@/lib/auth/session';
import { findValidToken } from '@/lib/auth/tokens';

export const metadata: Metadata = {
  title: 'Create your account',
  // The token is in the URL: never send it to other sites as a referrer.
  referrer: 'no-referrer',
};

/** Landing page for setup and invitation links. */
export default async function AcceptInvitePage(props: PageProps<'/admin/accept'>) {
  await connection();
  const { token } = await props.searchParams;
  const rawToken = typeof token === 'string' ? token : '';
  const pending = await findValidToken(rawToken, ['setup', 'invite']);

  return (
    <AuthCard
      title="Create your admin account"
      description={
        pending
          ? 'Choose the name shown on your articles and a password.'
          : 'This link cannot be used.'
      }
      footer={
        <p>
          Already have an account?{' '}
          <Link href={ADMIN_LOGIN_PATH} className={authLinkClassName}>
            Sign in
          </Link>
        </p>
      }
    >
      {pending ? (
        <AcceptInviteForm
          token={rawToken}
          email={pending.email}
          passwordMinLength={PASSWORD_MIN_LENGTH}
        />
      ) : (
        <AuthNotice>
          This link is invalid, has already been used or has expired. Ask an admin to send you a new
          invitation.
        </AuthNotice>
      )}
    </AuthCard>
  );
}
