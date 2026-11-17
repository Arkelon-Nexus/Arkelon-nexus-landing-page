import { clsx } from 'clsx';

import type { PostStatus } from '@/types/blog';

const styles: Record<PostStatus, { label: string; className: string }> = {
  published: { label: 'Published', className: 'bg-accent-green text-primary-foreground' },
  draft: { label: 'Draft', className: 'bg-surface-muted text-heading' },
};

export function StatusBadge({ status }: { status: PostStatus }) {
  const style = styles[status];
  return (
    <span className={clsx('inline-flex rounded-pill px-3 py-1 text-label-medium', style.className)}>
      {style.label}
    </span>
  );
}
