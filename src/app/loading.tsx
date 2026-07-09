// loading.tsx — UI-и фаврии боркунӣ дар асоси React Suspense. Ҳангоми streaming
// шудани мундариҷаи роут (масалан /slow) худкор нишон дода мешавад.
export default function Loading() {
  return (
    <div data-testid="loading" className="flex flex-col items-center justify-center py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-white/15 border-t-sky-400" />
      <p className="mt-4 text-sm text-zinc-400">Боркунӣ…</p>
    </div>
  );
}
