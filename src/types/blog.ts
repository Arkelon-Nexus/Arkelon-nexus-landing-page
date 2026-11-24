export type PostStatus = 'draft' | 'published';

/** Card-level data for listings. Dates are ISO strings (safe to cache and serialise). */
export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  coverMediaId: string | null;
  /** Topic slug (see src/content/blog-topics.ts). */
  category: string;
  publishedAt: string;
  readingMinutes: number;
}

export interface PublishedPost extends PostSummary {
  contentHtml: string;
  updatedAt: string;
  authorName: string | null;
}

export interface PostPage {
  posts: PostSummary[];
  page: number;
  totalPages: number;
}

/** Admin editor model. */
export interface EditablePost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  contentHtml: string;
  coverMediaId: string | null;
  category: string;
  featured: boolean;
  status: PostStatus;
  publishedAt: string | null;
  updatedAt: string;
}

export interface AdminPostRow {
  id: string;
  slug: string;
  title: string;
  status: PostStatus;
  publishedAt: string | null;
  updatedAt: string;
}
