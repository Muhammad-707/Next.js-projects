import { forbidden, unauthorized } from "next/navigation";
import { PageHeader, Card, Note } from "@/components/ui";

// Саҳифаи намоишӣ барои forbidden() ва unauthorized().
//  /secure?role=guest → unauthorized() → unauthorized.tsx (401)
//  /secure?role=user  → forbidden()    → forbidden.tsx (403)
//  /secure?role=admin → мундариҷаи муҳофизатшуда (200)
export default async function SecurePage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;

  if (!role || role === "guest") unauthorized(); // ворид нашуда → 401
  if (role !== "admin") forbidden(); // ворид шуда, вале беиҷозат → 403

  return (
    <div data-testid="secure">
      <PageHeader
        title="🔒 Минтақаи муҳофизатшуда"
        subtitle="role=admin — дастрасӣ иҷозат дода шуд."
        category="special"
        file="app/secure/page.tsx"
      />
      <Card>
        <p className="text-emerald-300">Хуш омадед, admin! Шумо дастрасии пурра доред.</p>
      </Card>
      <div className="mt-4">
        <Note>
          Кӯшиш кунед: <code>?role=guest</code> → 401, <code>?role=user</code> → 403.
        </Note>
      </div>
    </div>
  );
}
