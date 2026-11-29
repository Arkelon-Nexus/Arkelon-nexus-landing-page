import type { Metadata } from 'next';
import Link from 'next/link';
import { connection } from 'next/server';

import { ResetPasswordForm } from '@/components/admin/account-forms';
import { AuthCard, authLinkClassName, AuthNotice } from '@/components/admin/auth-card';
import { PASSWORD_MIN_LENGTH } from '@/lib/auth/password';
import { findValidToken } from '@/lib/auth/tokens';

export const metadata: Metadata = {
  title: 'Choose a new password',
  // The token is in the URL: never send it to other sites as a referrer.
  referrer: 'no-referrer',
};

export default async function ResetPasswordPage(props: PageProps<'/admin/reset-password'>) {
  await connection();
  const { token } = await props.searchParams;
  const rawToken = typeof token === 'string' ? token : '';
  const pending = await findValidToken(rawToken, ['reset']);

  return (
    <AuthCard
      title="Choose a new password"
      description={
        pending
          ? `For ${pending.email}. You'll be signed out everywhere else.`
          : 'This link cannot be used.'
      }
    >
      {pending ? (
        <ResetPasswordForm
          token={rawToken}
          email={pending.email}
          passwordMinLength={PASSWORD_MIN_LENGTH}
        />
      ) : (
        <AuthNotice>
          This reset link is invalid, has already been used or has expired.{' '}
          <Link href="/admin/forgot-password" className={authLinkClassName}>
            Request a new one
          </Link>
          .
        </AuthNotice>
      )}
    </AuthCard>
  );
}
