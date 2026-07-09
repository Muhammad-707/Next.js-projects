import { BackLink, Pill } from "@/components/ui";

// unauthorized.tsx — ҳангоми даъвати unauthorized() нишон дода мешавад. Next.js
// коди ҳолати 401 бармегардонад. (experimental: authInterrupts)
export default function Unauthorized() {
  return (
    <div data-testid="unauthorized" className="py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-500/10 text-3xl ring-1 ring-sky-500/30">
        🔐
      </div>
      <p className="text-5xl font-bold text-sky-300">401</p>
      <h2 className="mt-3 text-xl font-semibold text-white">Иҷозат дода нашуд</h2>
      <p className="mt-2 text-sm text-zinc-400">Лутфан барои дастрасӣ ворид шавед.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Pill href="/secure?role=admin" tone="accent">Ҳамчун admin ворид шудан</Pill>
        <BackLink label="Бозгашт" />
      </div>
    </div>
  );
}
