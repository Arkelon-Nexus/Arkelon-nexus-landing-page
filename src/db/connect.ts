import { neon } from '@neondatabase/serverless';
import { drizzle as drizzleNeon } from 'drizzle-orm/neon-http';

import * as schema from './schema.ts';

/**
 * Creates a Drizzle client for a connection string.
 *
 * - `postgres://…` / `postgresql://…` → Neon over HTTP (production).
 * - `pglite:<directory>` → embedded PGlite, for local development and testing
 *   without a cloud database. Loaded lazily so production never imports it.
 *
 * Kept free of `server-only` and path aliases so CLI scripts can reuse it.
 */
export async function connectDatabase(url: string) {
  if (url.startsWith('pglite:')) {
    const [{ PGlite }, { drizzle }] = await Promise.all([
      import('@electric-sql/pglite'),
      import('drizzle-orm/pglite'),
    ]);
    const client = new PGlite(url.slice('pglite:'.length));
    // Both drivers expose the same query-builder API; the app is typed against Neon's.
    return drizzle(client, { schema }) as unknown as ReturnType<typeof createNeonDatabase>;
  }
  return createNeonDatabase(url);
}

function createNeonDatabase(url: string) {
  return drizzleNeon(neon(url), { schema });
}

export type Database = Awaited<ReturnType<typeof connectDatabase>>;
