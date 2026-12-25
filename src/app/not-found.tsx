import Link from 'next/link';
import type { Metadata } from 'next';

import { strings } from '@/config/strings';

export const metadata: Metadata = { title: strings.notFound.title };

/** Served with HTTP 404. */
export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-dvh items-center justify-center px-5 text-center">
      <div>
        <p aria-hidden="true" className="text-brand text-6xl font-extrabold">
          404
        </p>
        <h1 className="text-brand mt-4 text-2xl font-bold">{strings.notFound.title}</h1>
        <p className="text-ink-muted mt-2">{strings.notFound.body}</p>
        <Link
          href="/login/"
          className="bg-brand text-surface hover:bg-brand-hover mt-6 inline-flex min-h-11 items-center rounded-md px-6 font-semibold"
        >
          {strings.notFound.back}
        </Link>
      </div>
    </main>
  );
}
