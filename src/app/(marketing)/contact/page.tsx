import { PageHeader, Card, Pill } from "@/components/ui";

// URL: /contact
export default function Contact() {
  return (
    <div data-testid="contact">
      <PageHeader
        title="Тамос"
        subtitle="URL = /contact — ҳам дар гурӯҳи (marketing)."
        category="pattern"
        file="app/(marketing)/contact/page.tsx"
      />
      <Card>
        <p className="text-zinc-200">Email: hello@example.com</p>
        <p className="mt-2 text-zinc-400">Телефон: +992 00 000 00 00</p>
      </Card>
      <div className="mt-6"><Pill href="/about">← Дар бораи мо</Pill></div>
    </div>
  );
}
