import {
  boolean,
  customType,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core';

/**
 * `bytea` column. Buffers are passed straight to the driver: Neon's HTTP driver
 * encodes them as Postgres hex (`\x…`) and PGlite sends them as binary. Reads are
 * normalised to Buffer whichever form the driver returns.
 */
const bytea = customType<{ data: Buffer; driverData: Buffer | Uint8Array | string }>({
  dataType: () => 'bytea',
  toDriver: (value) => value,
  fromDriver: (value) =>
    typeof value === 'string' ? Buffer.from(value.replace(/^\\x/, ''), 'hex') : Buffer.from(value),
});

const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();

export const postStatus = pgEnum('post_status', ['draft', 'published']);

export const adminUsers = pgTable('admin_users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  passwordHash: text('password_hash').notNull(),
  createdAt: createdAt(),
});

/** Only a SHA-256 hash of each session token is stored; the raw token lives in the cookie. */
export const adminSessions = pgTable(
  'admin_sessions',
  {
    tokenHash: text('token_hash').primaryKey(),
    userId: uuid('user_id')
      .notNull()
      .references(() => adminUsers.id, { onDelete: 'cascade' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    createdAt: createdAt(),
  },
  (table) => [index('admin_sessions_user_idx').on(table.userId)],
);

export const adminTokenKind = pgEnum('admin_token_kind', ['setup', 'invite', 'reset']);

/**
 * Single-use emailed links: first-admin setup, invitations and password resets.
 * Only a SHA-256 hash of each token is stored; the raw token lives in the link.
 */
export const adminTokens = pgTable(
  'admin_tokens',
  {
    tokenHash: text('token_hash').primaryKey(),
    kind: adminTokenKind('kind').notNull(),
    email: text('email').notNull(),
    invitedBy: uuid('invited_by').references(() => adminUsers.id, { onDelete: 'set null' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    usedAt: timestamp('used_at', { withTimezone: true }),
    createdAt: createdAt(),
  },
  (table) => [index('admin_tokens_kind_email_idx').on(table.kind, table.email)],
);

/** Uploaded images, already resized and converted to WebP. */
export const media = pgTable('media', {
  id: uuid('id').primaryKey().defaultRandom(),
  data: bytea('data').notNull(),
  contentType: text('content_type').notNull(),
  width: integer('width').notNull(),
  height: integer('height').notNull(),
  byteSize: integer('byte_size').notNull(),
  uploadedBy: uuid('uploaded_by').references(() => adminUsers.id, { onDelete: 'set null' }),
  createdAt: createdAt(),
});

export const posts = pgTable(
  'posts',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    slug: text('slug').notNull().unique(),
    title: text('title').notNull(),
    excerpt: text('excerpt').notNull().default(''),
    /** Sanitised HTML produced by the admin editor. */
    contentHtml: text('content_html').notNull().default(''),
    coverMediaId: uuid('cover_media_id').references(() => media.id, { onDelete: 'set null' }),
    /** Topic slug from src/content/blog-topics.ts. */
    category: text('category').notNull().default('surveying'),
    /** Shown as the "Featured insight" on /blog (at most one post). */
    featured: boolean('featured').notNull().default(false),
    status: postStatus('status').notNull().default('draft'),
    publishedAt: timestamp('published_at', { withTimezone: true }),
    authorId: uuid('author_id').references(() => adminUsers.id, { onDelete: 'set null' }),
    createdAt: createdAt(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('posts_status_published_idx').on(table.status, table.publishedAt)],
);
