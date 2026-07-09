import { PageHeader, Card, Note } from "@/components/ui";

// Ин саҳифа қасдан 2 сония таъхир мекунад, то loading.tsx-ро намоиш диҳад.
// Азбаски Server Component аст ва await мекунад, Next.js loading.tsx-ро stream мекунад.
async function getData() {
  await new Promise((r) => setTimeout(r, 2000));
  return "Маълумот пас аз 2 сония омад ✅";
}

export default async function SlowPage() {
  const data = await getData();
  return (
    <div data-testid="slow">
      <PageHeader
        title="Боркунии сусти намоишӣ"
        subtitle="Ҳангоми боркунӣ, файли loading.tsx худкор нишон дода мешавад."
        category="special"
        file="app/loading.tsx"
      />
      <Card>
        <p className="text-zinc-200">{data}</p>
      </Card>
      <div className="mt-4">
        <Note>
          Барои дидани аниматсияи боркунӣ, аз саҳифаи асосӣ ба ин роут гузаред ё
          саҳифаро аз нав бор кунед (refresh).
        </Note>
      </div>
    </div>
  );
}
