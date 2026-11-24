import { clsx } from 'clsx';

import { AppLink } from '@/components/ui/app-link';
import { blogFilters } from '@/content/blog-topics';

export function blogFilterHref(filter?: string, page = 1): string {
  const query = new URLSearchParams();
  if (filter) query.set('topic', filter);
  if (page > 1) query.set('page', String(page));
  const search = query.toString();
  return `/blog${search ? `?${search}` : ''}#insights`;
}

/** Topic filter tabs. Real links, so filtering works without JavaScript and is shareable. */
export function BlogFilterTabs({ active }: { active?: string }) {
  const tabs = [{ slug: undefined, label: 'All insights' }, ...blogFilters];

  return (
    <nav aria-label="Filter insights by topic" className="-mx-gutter overflow-x-auto px-gutter">
      <ul className="flex w-max gap-3 pb-1">
        {tabs.map((tab) => {
          const isActive = tab.slug === active;
          return (
            <li key={tab.label}>
              <AppLink
                href={blogFilterHref(tab.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'block whitespace-nowrap rounded-control px-4 py-2.5 text-body-medium transition-colors duration-fast',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-muted text-heading hover:bg-secondary-hover',
                )}
              >
                {tab.label}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
