/**
 * Creates a blog admin, or resets the password of an existing one (e.g. a
 * forgotten password) from a developer machine. Admins normally join through the
 * emailed setup link or a dashboard invitation; see the README.
 *
 *   npm run admin:create -- <email> "<full name>"
 *
 * The password is never generated. It comes from, in order:
 *   1. ADMIN_PASSWORD environment variable (for automation).
 *   2. Interactive prompt (hidden input, typed twice) when run in a terminal.
 *
 * Reads DATABASE_URL from .env.local.
 */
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

async function choosePassword(): Promise<string> {
  const fromEnv = process.env.ADMIN_PASSWORD;
  if (fromEnv !== undefined) {
    if (fromEnv.length < PASSWORD_MIN_LENGTH) {
      console.error(`ADMIN_PASSWORD must be at least ${PASSWORD_MIN_LENGTH} characters.`);
      process.exit(1);
    }
    return fromEnv;
  }

  if (!process.stdin.isTTY) {
    console.error('No terminal to prompt for a password. Set ADMIN_PASSWORD instead.');
    process.exit(1);
  }

  for (;;) {
    const first = await askHidden(`Choose a password (min. ${PASSWORD_MIN_LENGTH} characters): `);
    if (first.length < PASSWORD_MIN_LENGTH) {
      console.error(`Too short: use at least ${PASSWORD_MIN_LENGTH} characters.`);
      continue;
    }
    const second = await askHidden('Type it again to confirm: ');
    if (first === second) return first;
    console.error('The passwords did not match. Try again.');
  }
}

const password = await choosePassword();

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
console.log('Any previous password for this admin no longer works.\n');
process.exit(0);
