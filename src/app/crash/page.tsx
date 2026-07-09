"use client";

import { useState } from "react";
import { PageHeader, Card, Note, Pill } from "@/components/ui";

// Ин саҳифа қасдан хато мепартояд, то error.tsx (Error Boundary)-ро намоиш диҳад.
export default function CrashPage() {
  const [boom, setBoom] = useState(false);

  if (boom) {
    throw new Error("Ин хатои қасдан барои намоиши error.tsx аст!");
  }

  return (
    <div data-testid="crash">
      <PageHeader
        title="Партофтани хатои намоишӣ"
        subtitle="Тугмаро зер кунед — хато партофта мешавад ва error.tsx намоиш дода мешавад."
        category="special"
        file="app/error.tsx"
      />
      <Card>
        <div className="flex items-center justify-between gap-4">
          <p className="text-zinc-300">Тугмаи зер хато мепартояд 👉</p>
          <button
            onClick={() => setBoom(true)}
            className="rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:opacity-90"
          >
            💥 Хато парто
          </button>
        </div>
      </Card>
      <div className="mt-4">
        <Note>
          Error Boundary хаторо дастгир мекунад ва тугмаи «Аз нав кӯшиш кунед»-ро
          нишон медиҳад (prop-и <code>unstable_retry</code> дар Next.js 16).
        </Note>
      </div>
    </div>
  );
}
