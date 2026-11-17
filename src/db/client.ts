import 'server-only';

import { connectDatabase, type Database } from './connect';

export class DatabaseNotConfiguredError extends Error {
  constructor() {
    super('DATABASE_URL is not set. See .env.example for setting up the Neon database.');
    this.name = 'DatabaseNotConfiguredError';
  }
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

// Stored on globalThis, not in module scope: Next bundles route handlers, server
// actions and pages separately (and reloads modules in dev), and each copy must share
// one client. Essential for PGlite, which cannot have two instances on one directory.
const globalForDb = globalThis as typeof globalThis & {
  __arkelonDatabase?: { url: string; database: Promise<Database> };
};

/** Lazily created, process-wide database client. */
export function getDb(): Promise<Database> {
  const url = process.env.DATABASE_URL;
  if (!url) return Promise.reject(new DatabaseNotConfiguredError());
  if (globalForDb.__arkelonDatabase?.url !== url) {
    globalForDb.__arkelonDatabase = { url, database: connectDatabase(url) };
  }
  return globalForDb.__arkelonDatabase.database;
}
