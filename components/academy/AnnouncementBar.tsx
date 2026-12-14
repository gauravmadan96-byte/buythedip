import Link from 'next/link';
import { programs } from '@/lib/content/academy';

/** Thin bar above the header with the next batch, like most course sites. */
export function AnnouncementBar() {
  const program = programs.find((p) => p.flagship) ?? programs[0];
  return (
    <div className="relative z-50 bg-[linear-gradient(90deg,#C99A42,#E6C27E_50%,#C99A42)] text-navy-950">
      <p className="container flex items-center justify-center gap-2 py-2 text-center text-[13px] font-medium sm:text-sm">
        <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-down" aria-hidden="true" />
        <span>
          {program.nextBatch ? `Next batch starts ${program.nextBatch}.` : 'Admissions open for the upcoming batch.'}{' '}
          <Link href="/courses#enrol" className="font-semibold underline underline-offset-2 hover:no-underline">
            Book your free counselling session
          </Link>
        </span>
      </p>
    </div>
  );
}
