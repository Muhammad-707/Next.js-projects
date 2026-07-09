import { PageHeader, Card, Note, Pill } from "@/components/ui";

// URL: /about  (гурӯҳи (marketing) ба роҳ дохил намешавад)
export default function About() {
  return (
    <div data-testid="about">
      <PageHeader
        title="Дар бораи мо"
        subtitle="URL = /about — на /marketing/about."
        category="pattern"
        file="app/(marketing)/about/page.tsx"
      />
      <Card>
        <p className="text-zinc-200">
          Ин саҳифа дар гурӯҳи <code>(marketing)</code> ҷойгир аст. Қавс ба Next.js
          мегӯяд, ки папкаро ба URL дохил накунад.
        </p>
      </Card>
      <div className="mt-4"><Note>Ҳам /about ва ҳам /contact як layout-и гурӯҳро истифода мебаранд.</Note></div>
      <div className="mt-6"><Pill href="/contact" tone="accent">→ Саҳифаи Тамос</Pill></div>
    </div>
  );
}
