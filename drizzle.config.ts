import { defineConfig } from 'drizzle-kit';

// drizzle-kit does not read Next's env files; load the local one if present.
try {
  process.loadEnvFile('.env.local');
} catch {
  // No .env.local: rely on the shell environment (e.g. CI).
}

const url = process.env.DATABASE_URL ?? '';
const isPglite = url.startsWith('pglite:');

export default defineConfig({
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  ...(isPglite
    ? { driver: 'pglite', dbCredentials: { url: url.slice('pglite:'.length) } }
    : { dbCredentials: { url } }),
});
