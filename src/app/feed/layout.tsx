import { PageHeader } from "@/components/ui";

// feed/layout.tsx — слоти @modal-ро дар паҳлӯи children render мекунад.
// Модал бо роути интерсептӣ (.)photo кор мекунад.
export default function FeedLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: React.ReactNode;
}) {
  return (
    <div data-testid="feed-layout">
      <PageHeader
        title="Лента бо модал"
        subtitle="Клики нарм → модал (.)photo. Кушодани мустақим → саҳифаи пурра."
        category="pattern"
        file="app/feed/@modal/(.)photo/[id]/page.tsx"
      />
      {children}
      {modal}
    </div>
  );
}
