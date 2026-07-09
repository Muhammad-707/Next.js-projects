import Link from "next/link";

// (.)photo — Intercepting Route. (.) сегментҳои ҲАМСАТҲро интерсепт мекунад.
// Ҳангоми навигатсияи нарм аз /feed ба /feed/photo/[id] ин модал ба ҷои саҳифаи
// пурра намоиш дода мешавад (URL иваз мешавад, контекст нигоҳ дошта мешавад).
export default async function PhotoModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div
      data-testid="photo-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0b0d14] p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">Расми #{id}</h2>
          <Link
            href="/feed"
            className="rounded-lg px-2 py-1 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            ✕
          </Link>
        </div>
        <div className="mt-4 flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-fuchsia-600 text-4xl font-bold text-white">
          #{id}
        </div>
        <p className="mt-4 text-center text-xs text-zinc-500">
          Ин модал аз (.)photo меояд. URL: /feed/photo/{id}
        </p>
      </div>
    </div>
  );
}
