import 'server-only';

import { createHash, randomBytes } from 'node:crypto';

import { and, count, eq, gt, inArray, isNull, lt } from 'drizzle-orm';

import { getDb } from '@/db/client';
import { adminTokens, adminUsers } from '@/db/schema';
import { getSiteUrl } from '@/lib/env';

export type TokenKind = 'setup' | 'invite' | 'reset';

const HOUR_MS = 60 * 60 * 1000;
export const TOKEN_TTL_MS: Record<TokenKind, number> = {
  setup: HOUR_MS,
  invite: 7 * 24 * HOUR_MS,
  reset: HOUR_MS,
};

const TOKEN_PATH: Record<TokenKind, string> = {
  setup: '/admin/accept',
  invite: '/admin/accept',
  reset: '/admin/reset-password',
};

export interface TokenRecord {
  kind: TokenKind;
  email: string;
}

export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}

/** The emailed link for a raw token. */
export function tokenUrl(kind: TokenKind, token: string): string {
  return `${getSiteUrl()}${TOKEN_PATH[kind]}?token=${encodeURIComponent(token)}`;
}

/**
 * Issues a single-use link token. Any earlier unused token of the same kind for the
 * same email stops working, so only the most recent email's link is valid.
 */
export async function issueToken(
  kind: TokenKind,
  email: string,
  invitedBy: string | null = null,
): Promise<string> {
  const db = await getDb();
  const token = randomBytes(32).toString('base64url');

  await db.delete(adminTokens).where(lt(adminTokens.expiresAt, new Date()));
  await db
    .delete(adminTokens)
    .where(
      and(eq(adminTokens.kind, kind), eq(adminTokens.email, email), isNull(adminTokens.usedAt)),
    );
  await db.insert(adminTokens).values({
    tokenHash: hashToken(token),
    kind,
    email,
    invitedBy,
    expiresAt: new Date(Date.now() + TOKEN_TTL_MS[kind]),
  });
  return token;
}

/** The token's details if it is unused, unexpired and of one of `kinds`; otherwise null. */
export async function findValidToken(
  token: string,
  kinds: readonly TokenKind[],
): Promise<TokenRecord | null> {
  if (!token) return null;
  const db = await getDb();
  const [row] = await db
    .select({ kind: adminTokens.kind, email: adminTokens.email })
    .from(adminTokens)
    .where(
      and(
        eq(adminTokens.tokenHash, hashToken(token)),
        inArray(adminTokens.kind, [...kinds]),
        isNull(adminTokens.usedAt),
        gt(adminTokens.expiresAt, new Date()),
      ),
    )
    .limit(1);
  return row ?? null;
}

/**
 * Marks the token used in a single conditional update, so two simultaneous
 * submissions cannot both succeed. Returns its details, or null if it was not valid.
 */
export async function consumeToken(
  token: string,
  kinds: readonly TokenKind[],
): Promise<TokenRecord | null> {
  if (!token) return null;
  const db = await getDb();
  const [row] = await db
    .update(adminTokens)
    .set({ usedAt: new Date() })
    .where(
      and(
        eq(adminTokens.tokenHash, hashToken(token)),
        inArray(adminTokens.kind, [...kinds]),
        isNull(adminTokens.usedAt),
        gt(adminTokens.expiresAt, new Date()),
      ),
    )
    .returning({ kind: adminTokens.kind, email: adminTokens.email });
  return row ?? null;
}

export async function countAdmins(): Promise<number> {
  const db = await getDb();
  const [row] = await db.select({ value: count() }).from(adminUsers);
  return row?.value ?? 0;
}

export async function adminExists(email: string): Promise<boolean> {
  const db = await getDb();
  const [row] = await db
    .select({ id: adminUsers.id })
    .from(adminUsers)
    .where(eq(adminUsers.email, email))
    .limit(1);
  return Boolean(row);
}

/** The first-admin owner address from ADMIN_OWNER_EMAIL, normalised. */
export function ownerEmail(): string | null {
  const value = process.env.ADMIN_OWNER_EMAIL?.trim().toLowerCase();
  return value && value.includes('@') ? value : null;
}

/** "jane@example.com" → "j•••@example.com", safe to show on a public page. */
export function maskEmail(email: string): string {
  const [local = '', domain = ''] = email.split('@');
  return `${local.slice(0, 1)}•••@${domain}`;
}
