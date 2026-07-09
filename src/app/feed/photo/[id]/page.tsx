import { PageHeader, Card, Pill } from "@/components/ui";

// URL: /feed/photo/[id] — саҳифаи ПУРРАИ расм. Ҳангоми кушодани мустақим ё
// навигатсияи сахт (refresh) ин нишон дода мешавад (на модал).
export default async function PhotoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div data-testid="photo-page">
      <PageHeader
        title={`Расми #${id}`}
        subtitle="Саҳифаи пурра (навигатсияи сахт / кушодани мустақим)."
        category="pattern"
        file="app/feed/photo/[id]/page.tsx"
      />
      <Card>
        <div className="flex aspect-video items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-fuchsia-600 text-4xl font-bold text-white">
          #{id}
        </div>
      </Card>
      <div className="mt-6"><Pill href="/feed">← Бозгашт ба лента</Pill></div>
    </div>
  );
}
