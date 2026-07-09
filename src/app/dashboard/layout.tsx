import { PageHeader } from "@/components/ui";

// dashboard/layout.tsx — Parallel Routes. Слот @team ҳамчун prop мерасад ва дар
// паҳлӯи `children` ҳамзамон render мешавад. Слотҳо ба URL таъсир намерасонанд.
export default function DashboardLayout({
  children,
  team,
}: {
  children: React.ReactNode;
  team: React.ReactNode;
}) {
  return (
    <div data-testid="dashboard-layout">
      <PageHeader
        title="Дашборд"
        subtitle="Ду слот дар як саҳифа: children ва @team (параллелӣ)."
        category="pattern"
        file="app/dashboard/layout.tsx"
      />
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <p className="mb-3 text-xs font-medium text-zinc-500">slot: children</p>
          {children}
        </div>
        <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-6">
          <p className="mb-3 text-xs font-medium text-emerald-300">slot: @team</p>
          {team}
        </div>
      </div>
    </div>
  );
}
