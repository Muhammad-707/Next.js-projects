import { BackLink } from "@/components/ui";

// forbidden.tsx — ҳангоми даъвати forbidden() нишон дода мешавад. Next.js коди
// ҳолати 403 бармегардонад. (experimental: authInterrupts)
export default function Forbidden() {
  return (
    <div data-testid="forbidden" className="py-20 text-center">
      <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-500/10 text-3xl ring-1 ring-amber-500/30">
        🚫
      </div>
      <p className="text-5xl font-bold text-amber-300">403</p>
      <h2 className="mt-3 text-xl font-semibold text-white">Манъ аст</h2>
      <p className="mt-2 text-sm text-zinc-400">
        Шумо ворид шудаед, вале ҳуқуқи дастрасӣ ба ин манбаъро надоред.
      </p>
      <div className="mt-6 flex justify-center">
        <BackLink label="Бозгашт ба Асосӣ" />
      </div>
    </div>
  );
}
