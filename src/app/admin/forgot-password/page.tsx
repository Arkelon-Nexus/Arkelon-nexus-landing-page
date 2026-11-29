import type { Metadata } from 'next';
import Link from 'next/link';

import { ForgotPasswordForm } from '@/components/admin/account-forms';
import { AuthCard, authLinkClassName } from '@/components/admin/auth-card';
import { ADMIN_LOGIN_PATH } from '@/lib/auth/session';

export const metadata: Metadata = { title: 'Forgot password' };

export default function ForgotPasswordPage() {
  return (
    <AuthCard
      title="Forgot your password?"
      description="Enter the email you sign in with and we'll send you a link to choose a new one."
      footer={
        <p>
          <Link href={ADMIN_LOGIN_PATH} className={authLinkClassName}>
            Back to sign in
          </Link>
        </p>
      }
    >
      <ForgotPasswordForm />
    </AuthCard>
  );
}
