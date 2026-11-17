import { clsx } from 'clsx';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import { AppLink } from '@/components/ui/app-link';

interface PaginationProps {
  page: number;
  totalPages: number;
  /** Builds the href for a page number. */
  hrefFor: (page: number) => string;
}

const itemClassName =
  'flex size-11 items-center justify-center rounded-control text-label-large transition-colors duration-fast';

export function Pagination({ page, totalPages, hrefFor }: PaginationProps) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);

  return (
    <nav aria-label="Blog pages" className="mt-14 flex justify-center">
      <ul className="flex flex-wrap items-center gap-2">
        <li>
          {page > 1 ? (
            <AppLink href={hrefFor(page - 1)} className={clsx(itemClassName, 'hover:bg-secondary')}>
              <ChevronLeft aria-hidden="true" className="size-5" />
              <span className="sr-only">Previous page</span>
            </AppLink>
          ) : null}
        </li>
        {pages.map((number) => (
          <li key={number}>
            <AppLink
              href={hrefFor(number)}
              aria-current={number === page ? 'page' : undefined}
              className={clsx(
                itemClassName,
                number === page
                  ? 'bg-primary text-primary-foreground'
                  : 'text-heading hover:bg-secondary',
              )}
            >
              <span className="sr-only">Page </span>
              {number}
            </AppLink>
          </li>
        ))}
        <li>
          {page < totalPages ? (
            <AppLink href={hrefFor(page + 1)} className={clsx(itemClassName, 'hover:bg-secondary')}>
              <ChevronRight aria-hidden="true" className="size-5" />
              <span className="sr-only">Next page</span>
            </AppLink>
          ) : null}
        </li>
      </ul>
    </nav>
  );
}
