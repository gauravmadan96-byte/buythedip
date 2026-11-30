import Link from 'next/link';
import type { Crumb } from '@/lib/schema';
import { ChevronRightIcon } from './Icons';

/** Visible breadcrumb trail. Pair with breadcrumbSchema() for JSON-LD. */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-ink-subtle">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className="text-ink-muted">
                  {c.name}
                </span>
              ) : (
                <>
                  <Link href={c.path} className="hover:text-sea-light">
                    {c.name}
                  </Link>
                  <ChevronRightIcon className="h-3.5 w-3.5" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
