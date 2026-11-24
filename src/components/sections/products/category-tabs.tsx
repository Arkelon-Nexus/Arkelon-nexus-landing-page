import { clsx } from 'clsx';

import { AppLink } from '@/components/ui/app-link';
import { productCategoryHref } from '@/config/navigation';
import { productCategories } from '@/content/products';

interface CategoryTabsProps {
  activeSlug: string;
}

/**
 * Category switcher above each product listing. Each tab is a real link to the
 * category page; scrolls sideways on narrow screens instead of wrapping.
 */
export function CategoryTabs({ activeSlug }: CategoryTabsProps) {
  return (
    <nav aria-label="Product categories" className="-mx-gutter overflow-x-auto px-gutter">
      <ul className="flex w-max gap-3 pb-1">
        {productCategories.map((category) => {
          const isActive = category.slug === activeSlug;
          return (
            <li key={category.slug}>
              <AppLink
                href={productCategoryHref(category.slug)}
                aria-current={isActive ? 'page' : undefined}
                className={clsx(
                  'block whitespace-nowrap rounded-control px-5 py-3 text-body-large transition-colors duration-fast',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-surface-field text-heading hover:bg-secondary-hover',
                )}
              >
                {category.title}
              </AppLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
