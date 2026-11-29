'use server';

import { and, count, eq, isNull } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import { getDb } from '@/db/client';
import { adminTokens, adminUsers } from '@/db/schema';
import { actionEmail, sendEmail } from '@/lib/email';
import type { FormState } from '@/types/forms';

import { requireAdmin } from './session';
import { adminExists, issueToken, tokenUrl } from './tokens';

// 'use server' files may only export async functions.
const ADMINS_PATH = '/admin/admins';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Invites someone by email. Inviting the same address again replaces the earlier
 * link. The link is also returned so it can be copied if the email does not arrive.
 */
export async function inviteAdminAction(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const admin = await requireAdmin();
  const email = String(formData.get('email') ?? '')
    .trim()
    .toLowerCase();

  if (!EMAIL.test(email)) {
    return {
      status: 'error',
      message: 'Enter a valid email address.',
      fieldErrors: { email: 'Enter a valid email address.' },
    };
  }
  if (await adminExists(email)) {
    return { status: 'error', message: `${email} is already an admin.` };
  }

  const url = tokenUrl('invite', await issueToken('invite', email, admin.id));
  const sent = await sendEmail(
    actionEmail({
      to: email,
      subject: `${admin.name} invited you to the Arkelon Nexus blog admin`,
      intro: `${admin.name} invited you to help manage the Arkelon Nexus blog. Use the button below to create your account and choose a password.`,
      buttonLabel: 'Accept invitation',
      url,
      footnote: 'This invitation works once and expires in 7 days.',
    }),
  );
  revalidatePath(ADMINS_PATH);

  return sent.ok
    ? { status: 'success', message: `Invitation emailed to ${email}.`, link: url }
    : {
        status: 'error',
        message: `The invitation was created, but the email could not be sent (${sent.error}). Copy the link below and send it to ${email} yourself.`,
        link: url,
      };
}

/** Cancels an unused invitation (identified by its stored hash, never the raw token). */
export async function revokeInviteAction(formData: FormData): Promise<void> {
  await requireAdmin();
  const tokenHash = String(formData.get('tokenHash') ?? '');
  const db = await getDb();
  await db
    .delete(adminTokens)
    .where(
      and(
        eq(adminTokens.tokenHash, tokenHash),
        eq(adminTokens.kind, 'invite'),
        isNull(adminTokens.usedAt),
      ),
    );
  revalidatePath(ADMINS_PATH);
}

/** Removes another admin (their sessions end immediately). Never yourself or the last one. */
export async function removeAdminAction(formData: FormData): Promise<void> {
  const admin = await requireAdmin();
  const id = String(formData.get('id') ?? '');
  if (!UUID.test(id) || id === admin.id) return;

  const db = await getDb();
  const [total] = await db.select({ value: count() }).from(adminUsers);
  if ((total?.value ?? 0) <= 1) return;

  await db.delete(adminUsers).where(eq(adminUsers.id, id));
  revalidatePath(ADMINS_PATH);
}
