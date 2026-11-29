'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { getDb } from '@/db/client';
import { adminSessions, adminUsers } from '@/db/schema';
import { actionEmail, sendEmail } from '@/lib/email';
import type { FormState } from '@/types/forms';

import { hashPassword, PASSWORD_MIN_LENGTH, verifyPassword } from './password';
import { ADMIN_LOGIN_PATH, createSession, destroySession } from './session';
import { createThrottle } from './throttle';
import {
  adminExists,
  consumeToken,
  countAdmins,
  findValidToken,
  issueToken,
  maskEmail,
  ownerEmail,
  tokenUrl,
} from './tokens';

const MINUTE_MS = 60 * 1000;
const loginThrottle = createThrottle(5, 15 * MINUTE_MS);
const resetRequestThrottle = createThrottle(3, 15 * MINUTE_MS);
const setupRequestThrottle = createThrottle(3, 15 * MINUTE_MS);

const TOO_MANY: FormState = {
  status: 'error',
  message: 'Too many attempts. Please wait 15 minutes and try again.',
};

function readEmail(formData: FormData): string {
  return String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();
}

/** Validates a new password + confirmation; returns field errors (empty when valid). */
function passwordErrors(password: string, confirmPassword: string): Record<string, string> {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return { password: `Use at least ${PASSWORD_MIN_LENGTH} characters.` };
  }
  if (password !== confirmPassword) return { confirmPassword: 'The passwords do not match.' };
  return {};
}

/* ----------------------------------------------------------------- Sign in / out */

const INVALID_CREDENTIALS: FormState = {
  status: 'error',
  message: 'Incorrect email or password.',
};

export async function loginAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const email = readEmail(formData);
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { status: 'error', message: 'Enter your email and password.' };
  }
  if (loginThrottle.isLimited(email)) return TOO_MANY;

  const db = await getDb();
  const [user] = await db
    .select({ id: adminUsers.id, passwordHash: adminUsers.passwordHash })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  // Same response (and similar timing) whether the email exists or not.
  const isValid = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !isValid) {
    loginThrottle.record(email);
    return INVALID_CREDENTIALS;
  }

  loginThrottle.reset(email);
  await createSession(user.id);
  redirect('/admin');
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect(ADMIN_LOGIN_PATH);
}

/* ------------------------------------------------------------ First-admin setup */

/**
 * Emails a setup link to ADMIN_OWNER_EMAIL, only while no admin exists. The address
 * comes from the server's environment, never from the form, so a visitor who finds
 * this page can only ever send the link to the owner's inbox.
 */
export async function requestSetupAction(_previous: FormState): Promise<FormState> {
  const owner = ownerEmail();
  if (!owner) {
    return { status: 'error', message: 'ADMIN_OWNER_EMAIL is not set on the server.' };
  }
  if ((await countAdmins()) > 0) {
    return { status: 'error', message: 'Setup is already complete. Sign in instead.' };
  }
  if (setupRequestThrottle.isLimited('setup')) return TOO_MANY;
  setupRequestThrottle.record('setup');

  const token = await issueToken('setup', owner);
  const sent = await sendEmail(
    actionEmail({
      to: owner,
      subject: 'Set up your Arkelon Nexus blog admin account',
      intro:
        'Use the button below to create the first admin account for the Arkelon Nexus blog. You will choose your own password.',
      buttonLabel: 'Create my admin account',
      url: tokenUrl('setup', token),
      footnote: 'This link works once and expires in 1 hour. If you did not ask for it, ignore it.',
    }),
  );
  if (!sent.ok) {
    return { status: 'error', message: `The setup email could not be sent: ${sent.error}` };
  }
  return {
    status: 'success',
    message: `Setup link sent to ${maskEmail(owner)}. Check your inbox.`,
  };
}

/* ------------------------------------------------- Accept a setup or invite link */

const LINK_INVALID: FormState = {
  status: 'error',
  message: 'This link is invalid, already used or expired. Ask for a new one.',
};

export async function acceptInviteAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = String(formData.get('token') ?? '');
  const name = String(formData.get('name') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  const fieldErrors = passwordErrors(password, String(formData.get('confirmPassword') ?? ''));
  if (!name) fieldErrors.name = 'Enter your full name.';
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  // Check before consuming, so a refused attempt does not burn the link.
  const pending = await findValidToken(token, ['setup', 'invite']);
  if (!pending) return LINK_INVALID;
  if (await adminExists(pending.email)) {
    return { status: 'error', message: 'An account already exists for this email. Sign in.' };
  }
  if (pending.kind === 'setup' && (await countAdmins()) > 0) {
    return { status: 'error', message: 'Setup is already complete. Sign in instead.' };
  }

  const claimed = await consumeToken(token, ['setup', 'invite']);
  if (!claimed) return LINK_INVALID;

  const db = await getDb();
  const [created] = await db
    .insert(adminUsers)
    .values({ email: claimed.email, name, passwordHash: await hashPassword(password) })
    .onConflictDoNothing({ target: adminUsers.email })
    .returning({ id: adminUsers.id });
  if (!created) {
    return { status: 'error', message: 'An account already exists for this email. Sign in.' };
  }

  await createSession(created.id);
  redirect('/admin');
}

/* ---------------------------------------------------------------- Password reset */

export async function requestPasswordResetAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const email = readEmail(formData);
  if (!email || !email.includes('@')) {
    return {
      status: 'error',
      message: 'Enter the email you sign in with.',
      fieldErrors: { email: 'Enter a valid email address.' },
    };
  }
  if (resetRequestThrottle.isLimited(email)) return TOO_MANY;
  resetRequestThrottle.record(email);

  // Same answer whether or not the account exists, so the form cannot be used to
  // discover admin emails. Delivery problems are logged on the server.
  if (await adminExists(email)) {
    const token = await issueToken('reset', email);
    await sendEmail(
      actionEmail({
        to: email,
        subject: 'Reset your Arkelon Nexus blog admin password',
        intro: 'Someone asked to reset the password for this blog admin account.',
        buttonLabel: 'Choose a new password',
        url: tokenUrl('reset', token),
        footnote:
          'This link works once and expires in 1 hour. If you did not ask for it, ignore this email; your password stays the same.',
      }),
    );
  }
  return {
    status: 'success',
    message: 'If that email belongs to an admin, a reset link is on its way. Check your inbox.',
  };
}

export async function resetPasswordAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const token = String(formData.get('token') ?? '');
  const password = String(formData.get('password') ?? '');

  const fieldErrors = passwordErrors(password, String(formData.get('confirmPassword') ?? ''));
  if (Object.keys(fieldErrors).length > 0) {
    return { status: 'error', message: 'Please fix the highlighted fields.', fieldErrors };
  }

  const claimed = await consumeToken(token, ['reset']);
  if (!claimed) return LINK_INVALID;

  const db = await getDb();
  const [user] = await db
    .update(adminUsers)
    .set({ passwordHash: await hashPassword(password) })
    .where(eq(adminUsers.email, claimed.email))
    .returning({ id: adminUsers.id });
  if (!user) return LINK_INVALID;

  // Sign out every other device that used the old password.
  await db.delete(adminSessions).where(eq(adminSessions.userId, user.id));
  await createSession(user.id);
  redirect('/admin');
}
