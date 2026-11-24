'use client';

import { CheckCircle2, Eye } from 'lucide-react';
import { useActionState, useEffect, useState } from 'react';

import { Button } from '@/components/ui/button';
import { blogTopics, DEFAULT_TOPIC } from '@/content/blog-topics';
import { savePostAction } from '@/lib/blog/actions';
import type { EditablePost, PostStatus } from '@/types/blog';
import { initialFormState } from '@/types/forms';
import { slugify } from '@/utils/text';

import { CoverImageField } from './cover-image-field';
import { fieldClassName, fieldErrorClassName, hintClassName, labelClassName } from './form-styles';
import { RichTextEditor } from './rich-text-editor';
import { StatusBadge } from './status-badge';

interface PostEditorProps {
  /** Existing post, or `null` when writing a new one. */
  post: EditablePost | null;
  /** Message to show after a redirect (e.g. the first save of a new post). */
  initialNotice?: string;
}

export function PostEditor({ post, initialNotice }: PostEditorProps) {
  const [state, formAction, isPending] = useActionState(savePostAction, initialFormState);

  const [title, setTitle] = useState(post?.title ?? '');
  const [slug, setSlug] = useState(post?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? '');
  const [coverMediaId, setCoverMediaId] = useState(post?.coverMediaId ?? null);
  const [contentHtml, setContentHtml] = useState(post?.contentHtml ?? '');
  const [category, setCategory] = useState(post?.category ?? DEFAULT_TOPIC);
  const [featured, setFeatured] = useState(post?.featured ?? false);
  const [isDirty, setIsDirty] = useState(false);

  const status: PostStatus = post?.status ?? 'draft';
  const effectiveSlug = slugTouched ? slug : slugify(title);
  const errors = state.status === 'error' ? (state.fieldErrors ?? {}) : {};
  const notice =
    state.status === 'success'
      ? state.message
      : state.status === 'idle'
        ? initialNotice
        : undefined;

  // A completed save makes the form clean again.
  const [lastState, setLastState] = useState(state);
  if (state !== lastState) {
    setLastState(state);
    if (state.status === 'success') setIsDirty(false);
  }

  // Warn before leaving with unsaved changes (subscribing to a browser event).
  useEffect(() => {
    if (!isDirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [isDirty]);

  function markDirty<T>(setter: (value: T) => void) {
    return (value: T) => {
      setter(value);
      setIsDirty(true);
    };
  }

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-editor" noValidate>
      <input type="hidden" name="id" value={post?.id ?? ''} />
      <input type="hidden" name="contentHtml" value={contentHtml} />
      <input type="hidden" name="coverMediaId" value={coverMediaId ?? ''} />
      <input type="hidden" name="slug" value={effectiveSlug} />

      <div className="space-y-6">
        {notice ? (
          <p
            role="status"
            className="flex items-center gap-2 rounded-control bg-surface p-4 text-body-medium text-heading shadow-card"
          >
            <CheckCircle2 aria-hidden="true" className="size-5 text-accent-green" />
            {notice}
          </p>
        ) : null}
        {state.status === 'error' && state.message ? (
          <p
            role="alert"
            className="rounded-control bg-surface p-4 text-body-medium text-danger shadow-card"
          >
            {state.message}
          </p>
        ) : null}

        <div>
          <label htmlFor="title" className={labelClassName}>
            Title
          </label>
          <input
            id="title"
            name="title"
            value={title}
            onChange={(event) => markDirty(setTitle)(event.target.value)}
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? 'title-error' : undefined}
            className={`${fieldClassName} text-title-large`}
            placeholder="A clear, descriptive headline"
          />
          {errors.title ? (
            <p id="title-error" className={fieldErrorClassName}>
              {errors.title}
            </p>
          ) : null}
        </div>

        <div>
          <span id="content-label" className={labelClassName}>
            Article
          </span>
          <RichTextEditor
            initialHtml={post?.contentHtml ?? ''}
            onChange={markDirty(setContentHtml)}
            labelledBy="content-label"
            invalid={Boolean(errors.content)}
          />
          {errors.content ? <p className={fieldErrorClassName}>{errors.content}</p> : null}
        </div>
      </div>

      <aside className="space-y-6">
        <div className="space-y-4 rounded-card bg-surface p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-label-large text-heading">Status</span>
            <StatusBadge status={status} />
          </div>
          <div className="grid gap-2">
            {status === 'published' ? (
              <>
                <Button type="submit" name="intent" value="save" disabled={isPending}>
                  {isPending ? 'Saving…' : 'Update live post'}
                </Button>
                <Button
                  type="submit"
                  name="intent"
                  value="unpublish"
                  variant="secondary"
                  disabled={isPending}
                >
                  Unpublish
                </Button>
              </>
            ) : (
              <>
                <Button type="submit" name="intent" value="publish" disabled={isPending}>
                  {isPending ? 'Saving…' : 'Publish'}
                </Button>
                <Button
                  type="submit"
                  name="intent"
                  value="save"
                  variant="secondary"
                  disabled={isPending}
                >
                  Save draft
                </Button>
              </>
            )}
          </div>
          {status === 'published' && post ? (
            <a
              href={`/blog/${post.slug}`}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 text-label-large text-primary hover:underline"
            >
              <Eye aria-hidden="true" className="size-4" />
              View on website
            </a>
          ) : (
            <p className={hintClassName}>Drafts are private until you publish them.</p>
          )}
        </div>

        <div className="space-y-6 rounded-card bg-surface p-5 shadow-card">
          <CoverImageField value={coverMediaId} onChange={markDirty(setCoverMediaId)} />

          <div>
            <label htmlFor="category" className={labelClassName}>
              Topic
            </label>
            <select
              id="category"
              name="category"
              value={category}
              onChange={(event) => markDirty(setCategory)(event.target.value)}
              className={fieldClassName}
            >
              {blogTopics.map((topic) => (
                <option key={topic.slug} value={topic.slug}>
                  {topic.label}
                </option>
              ))}
            </select>
            <p className={hintClassName}>Shown on the post card and used by the blog filters.</p>
          </div>

          <label className="flex items-start gap-3 text-body-medium text-heading">
            <input
              type="checkbox"
              name="featured"
              checked={featured}
              onChange={(event) => markDirty(setFeatured)(event.target.checked)}
              className="mt-1 size-4 accent-primary"
            />
            <span>
              Feature this post
              <span className={`block ${hintClassName}`}>
                Shows it as the large &ldquo;Featured insight&rdquo; at the top of the blog. Only
                one post is featured at a time.
              </span>
            </span>
          </label>

          <div>
            <label htmlFor="excerpt" className={labelClassName}>
              Summary
            </label>
            <textarea
              id="excerpt"
              name="excerpt"
              rows={4}
              value={excerpt}
              maxLength={300}
              onChange={(event) => markDirty(setExcerpt)(event.target.value)}
              aria-invalid={Boolean(errors.excerpt)}
              aria-describedby="excerpt-hint"
              className={fieldClassName}
            />
            <p id="excerpt-hint" className={hintClassName}>
              Shown on blog cards and in search results. Leave empty to use the first lines of the
              article.
            </p>
            {errors.excerpt ? <p className={fieldErrorClassName}>{errors.excerpt}</p> : null}
          </div>

          <div>
            <label htmlFor="slug-field" className={labelClassName}>
              Web address
            </label>
            <div className="flex items-center rounded-control border border-border-strong bg-surface-muted text-body-medium text-muted">
              <span className="pl-3">/blog/</span>
              <input
                id="slug-field"
                value={effectiveSlug}
                onChange={(event) => {
                  setSlugTouched(true);
                  markDirty(setSlug)(slugify(event.target.value));
                }}
                aria-invalid={Boolean(errors.slug)}
                className="w-full rounded-r-control bg-surface px-2 py-2.5 text-body"
              />
            </div>
            <p className={hintClassName}>
              Created from the title. Changing it later breaks shared links.
            </p>
            {errors.slug ? <p className={fieldErrorClassName}>{errors.slug}</p> : null}
          </div>
        </div>
      </aside>
    </form>
  );
}
