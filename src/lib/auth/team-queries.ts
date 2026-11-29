import 'server-only';

import { and, asc, desc, eq, gt, isNull } from 'drizzle-orm';

import { getDb } from '@/db/client';
import { adminTokens, adminUsers } from '@/db/schema';

export interface AdminListItem {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

export interface PendingInvite {
  tokenHash: string;
  email: string;
  invitedByName: string | null;
  expiresAt: Date;
}

export async function listAdmins(): Promise<AdminListItem[]> {
  const db = await getDb();
  return db
    .select({
      id: adminUsers.id,
      name: adminUsers.name,
      email: adminUsers.email,
      createdAt: adminUsers.createdAt,
    })
    .from(adminUsers)
    .orderBy(asc(adminUsers.createdAt));
}

export async function listPendingInvites(): Promise<PendingInvite[]> {
  const db = await getDb();
  return db
    .select({
      tokenHash: adminTokens.tokenHash,
      email: adminTokens.email,
      invitedByName: adminUsers.name,
      expiresAt: adminTokens.expiresAt,
    })
    .from(adminTokens)
    .leftJoin(adminUsers, eq(adminUsers.id, adminTokens.invitedBy))
    .where(
      and(
        eq(adminTokens.kind, 'invite'),
        isNull(adminTokens.usedAt),
        gt(adminTokens.expiresAt, new Date()),
      ),
    )
    .orderBy(desc(adminTokens.createdAt));
}
