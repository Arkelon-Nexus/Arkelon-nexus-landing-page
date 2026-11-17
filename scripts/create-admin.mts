/**
 * Creates a blog admin, or resets the password of an existing one.
 *
 *   npm run admin:create -- <email> "<full name>"
 *
 * Password source, in order:
 *   1. ADMIN_PASSWORD environment variable (for automation).
 *   2. Interactive prompt (hidden input, typed twice) when run in a terminal.
 *      Press Enter at the first prompt to generate one instead.
 *   3. A generated password (letters and digits only, so double-click copies it
 *      whole), printed once.
 *
 * Reads DATABASE_URL from .env.local.
 */
import { randomInt } from 'node:crypto';
import { createInterface } from 'node:readline';

import { connectDatabase } from '../src/db/connect.ts';
import { adminUsers } from '../src/db/schema.ts';
import { hashPassword, PASSWORD_MIN_LENGTH } from '../src/lib/auth/password.ts';

try {
  process.loadEnvFile('.env.local');
} catch {
  // Fall back to the shell environment.
}

const [emailArg, ...nameParts] = process.argv.slice(2);
const email = emailArg?.trim().toLowerCase();
const name = nameParts.join(' ').trim();
const databaseUrl = process.env.DATABASE_URL;

if (!email || !email.includes('@') || !name) {
  console.error('Usage: npm run admin:create -- <email> "<full name>"');
  process.exit(1);
}
if (!databaseUrl) {
  console.error('DATABASE_URL is not set. Add it to .env.local first.');
  process.exit(1);
}

const ALPHANUMERIC = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';

/** 20 unambiguous letters/digits (~114 bits): no symbols to break double-click selection. */
function generatePassword(length = 20): string {
  return Array.from({ length }, () => ALPHANUMERIC[randomInt(ALPHANUMERIC.length)]).join('');
}

/** Reads a line from the terminal without echoing what is typed. */
function askHidden(question: string): Promise<string> {
  return new Promise((resolve) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    const writer = rl as unknown as { _writeToOutput: (text: string) => void };
    let prompted = false;
    writer._writeToOutput = (text: string) => {
      // Print the question once, then mask every keystroke.
      if (!prompted) {
        process.stdout.write(text);
        prompted = true;
      }
    };
    rl.question(question, (answer) => {
      rl.close();
      process.stdout.write('\n');
      resolve(answer);
    });
  });
}

async function choosePassword(): Promise<{ password: string; generated: boolean }> {
  const fromEnv = process.env.ADMIN_PASSWORD;
  if (fromEnv !== undefined) {
    if (fromEnv.length < PASSWORD_MIN_LENGTH) {
      console.error(`ADMIN_PASSWORD must be at least ${PASSWORD_MIN_LENGTH} characters.`);
      process.exit(1);
    }
    return { password: fromEnv, generated: false };
  }

  if (!process.stdin.isTTY) return { password: generatePassword(), generated: true };

  for (;;) {
    const first = await askHidden(
      `Choose a password (min. ${PASSWORD_MIN_LENGTH} characters, or press Enter to generate one): `,
    );
    if (first === '') return { password: generatePassword(), generated: true };
    if (first.length < PASSWORD_MIN_LENGTH) {
      console.error(`Too short: use at least ${PASSWORD_MIN_LENGTH} characters.`);
      continue;
    }
    const second = await askHidden('Type it again to confirm: ');
    if (first === second) return { password: first, generated: false };
    console.error('The passwords did not match. Try again.');
  }
}

const { password, generated } = await choosePassword();

const db = await connectDatabase(databaseUrl);
const passwordHash = await hashPassword(password);
const admin = await db
  .insert(adminUsers)
  .values({ email, name, passwordHash })
  .onConflictDoUpdate({ target: adminUsers.email, set: { name, passwordHash } })
  .returning({ id: adminUsers.id })
  .then(([row]) => row)
  .catch((error: unknown) => {
    // Postgres "undefined_table": the database exists but has not been migrated.
    const code = (error as { cause?: { code?: string } }).cause?.code;
    if (code === '42P01') {
      console.error('The blog tables do not exist yet. Run `npm run db:migrate` first.');
      process.exit(1);
    }
    throw error;
  });

console.log(`\nAdmin ready: ${email} (${admin?.id})`);
if (generated) {
  console.log(`Password:    ${password}`);
  console.log('Store it in a password manager now; it is not shown again.');
}
console.log('Any previous password for this admin no longer works.\n');
process.exit(0);
