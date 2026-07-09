import { Pill } from "@/components/ui";

// URL: /dashboard — ин слоти пинҳонии `children` аст.
export default function DashboardPage() {
  return (
    <div data-testid="dashboard">
      <h3 className="text-lg font-semibold text-white">Оморҳо</h3>
      <p className="mt-2 text-sm text-zinc-400">Фурӯш: 1,204 · Корбарон: 87</p>
      <div className="mt-4"><Pill href="/dashboard/settings">→ Танзимот</Pill></div>
    </div>
  );
}
