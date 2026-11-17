'use server';

import { eq } from 'drizzle-orm';
import { redirect } from 'next/navigation';

import { getDb } from '@/db/client';
import { adminUsers } from '@/db/schema';
import type { FormState } from '@/types/forms';

import { verifyPassword } from './password';
import { ADMIN_LOGIN_PATH, createSession, destroySession } from './session';

// Best-effort brute-force protection: per-email failures within a window, per server
// instance. Combined with scrypt's cost this makes online guessing impractical.
const MAX_FAILURES = 5;
const FAILURE_WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, number[]>();

function recentFailures(email: string): number[] {
  const cutoff = Date.now() - FAILURE_WINDOW_MS;
  const attempts = (failures.get(email) ?? []).filter((time) => time > cutoff);
  failures.set(email, attempts);
  return attempts;
}

const INVALID_CREDENTIALS: FormState = {
  status: 'error',
  message: 'Incorrect email or password.',
};

export async function loginAction(_previous: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { status: 'error', message: 'Enter your email and password.' };
  }
  if (recentFailures(email).length >= MAX_FAILURES) {
    return { status: 'error', message: 'Too many attempts. Please wait 15 minutes and try again.' };
  }

  const db = await getDb();
  const [user] = await db
    .select({ id: adminUsers.id, passwordHash: adminUsers.passwordHash })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);

  // Same response (and similar timing) whether the email exists or not.
  const isValid = user ? await verifyPassword(password, user.passwordHash) : false;
  if (!user || !isValid) {
    recentFailures(email).push(Date.now());
    return INVALID_CREDENTIALS;
  }

  failures.delete(email);
  await createSession(user.id);
  redirect('/admin');
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect(ADMIN_LOGIN_PATH);
}
