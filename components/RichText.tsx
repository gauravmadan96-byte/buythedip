import Link from 'next/link';
import { Fragment } from 'react';

/** Renders text with [label](/internal-path) markdown-style links. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\(\/[^)]*\))/g);
  return (
    <>
      {parts.map((p, i) => {
        const m = p.match(/^\[([^\]]+)\]\((\/[^)]*)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="font-medium text-sea-light underline decoration-sea/40 underline-offset-2 hover:decoration-sea-light">
            {m[1]}
          </Link>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        );
      })}
    </>
  );
}
