import { PageHeader } from "@/components/ui";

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
