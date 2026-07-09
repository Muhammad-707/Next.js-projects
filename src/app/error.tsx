"use client"; // Error boundary-ҳо ҳатман бояд Client Component бошанд

import { useEffect } from "react";
import Link from "next/link";

// error.tsx — хатогиҳои ғайричашмдошти runtime-ро дар як сегмент дастгир мекунад.
// Дар Next.js 16 барои барқарорсозӣ prop-и `unstable_retry` истифода мешавад
// (пеш аз ин `reset` ном дошт).
export default function Error({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div data-testid="error" className="mx-auto max-w-md py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-500/10 text-3xl ring-1 ring-rose-500/30">
        💥
      </div>
      <h2 className="text-2xl font-semibold text-white">Хатогӣ рӯй дод!</h2>
      <p className="mt-2 text-sm text-zinc-400">{error.message}</p>
      <div className="mt-6 flex justify-center gap-3">
        <button
          onClick={() => unstable_retry()}
          className="rounded-xl bg-gradient-to-r from-sky-500 to-fuchsia-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
        >
          Аз нав кӯшиш кунед
        </button>
        <Link
          href="/"
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10"
        >
          Бозгашт
        </Link>
      </div>
    </div>
  );
}
