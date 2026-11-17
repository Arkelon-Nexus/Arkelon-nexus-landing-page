/**
 * Applies the SQL migrations in ./drizzle to DATABASE_URL.
 *
 *   npm run db:migrate
 *
 * Uses the same drivers as the app (Neon over HTTP, or PGlite locally) instead of
 * drizzle-kit's WebSocket driver, which can fail silently on some networks.
 * Already-applied migrations are skipped, so it is safe to run on every deploy.
 */
import { neon } from '@neondatabase/serverless';

try {
  process.loadEnvFile('.env.local');
} catch {
  // Fall back to the shell environment (e.g. CI or hosting build step).
}

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}

const migrationsFolder = './drizzle';

if (url.startsWith('pglite:')) {
  const [{ PGlite }, { drizzle }, { migrate }] = await Promise.all([
    import('@electric-sql/pglite'),
    import('drizzle-orm/pglite'),
    import('drizzle-orm/pglite/migrator'),
  ]);
  const client = new PGlite(url.slice('pglite:'.length));
  await migrate(drizzle(client), { migrationsFolder });
  await client.close();
} else {
  const [{ drizzle }, { migrate }] = await Promise.all([
    import('drizzle-orm/neon-http'),
    import('drizzle-orm/neon-http/migrator'),
  ]);
  await migrate(drizzle(neon(url)), { migrationsFolder });
}

console.log('Migrations applied.');
process.exit(0);
