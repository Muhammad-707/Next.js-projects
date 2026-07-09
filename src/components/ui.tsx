import Link from "next/link";
import type { ReactNode } from "react";

// Системаи ягонаи дизайн — ҳамаи саҳифаҳо аз ин компонентҳо истифода мебаранд,
// то намуди мувофиқ ва зебо дошта бошанд.

// Рангҳо барои ҳар як категорияи конвенсия
export const categories = {
  routing: { label: "Асоси Routing", ring: "ring-sky-400/30", text: "text-sky-300", dot: "bg-sky-400" },
  special: { label: "Ҳолати Махсус", ring: "ring-amber-400/30", text: "text-amber-300", dot: "bg-amber-400" },
  backend: { label: "Backend & Server", ring: "ring-emerald-400/30", text: "text-emerald-300", dot: "bg-emerald-400" },
  monitor: { label: "Мониторинг", ring: "ring-violet-400/30", text: "text-violet-300", dot: "bg-violet-400" },
  pattern: { label: "Намунаи Роутинг", ring: "ring-pink-400/30", text: "text-pink-300", dot: "bg-pink-400" },
  other: { label: "Дигар Конвенсия", ring: "ring-cyan-400/30", text: "text-cyan-300", dot: "bg-cyan-400" },
  config: { label: "Route Segment Config", ring: "ring-slate-400/30", text: "text-slate-300", dot: "bg-slate-400" },
} as const;

export type Category = keyof typeof categories;

// Нишони категория (ранга)
export function Badge({ category }: { category: Category }) {
  const c = categories[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-xs font-medium ring-1 ${c.ring} ${c.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
      {c.label}
    </span>
  );
}

// Номи файлро ҳамчун "чип"-и monospace нишон медиҳад
export function FileChip({ children }: { children: ReactNode }) {
  return (
    <code className="rounded-md bg-black/40 px-2 py-0.5 font-mono text-[13px] text-zinc-300 ring-1 ring-white/10">
      {children}
    </code>
  );
}

// Корти асосӣ
export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-black/40 backdrop-blur-sm ${className}`}
    >
      {children}
    </div>
  );
}

// Сарлавҳаи саҳифа бо тавзеҳот ва badge-и категория
export function PageHeader({
  title,
  subtitle,
  category,
  file,
}: {
  title: string;
  subtitle?: string;
  category?: Category;
  file?: string;
}) {
  return (
    <header className="mb-8">
      <BackLink />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {category && <Badge category={category} />}
        {file && <FileChip>{file}</FileChip>}
      </div>
      <h1 className="mt-4 bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
        {title}
      </h1>
      {subtitle && <p className="mt-3 max-w-2xl text-zinc-400">{subtitle}</p>}
    </header>
  );
}

// Тугмаи бозгашт ба асосӣ
export function BackLink({ href = "/", label = "Бозгашт" }: { href?: string; label?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-1.5 text-sm text-zinc-400 transition hover:text-white"
    >
      <span aria-hidden>←</span> {label}
    </Link>
  );
}

// Қуттии эзоҳ (барои фаҳмондани конвенсия)
export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-sky-400/20 bg-sky-400/[0.06] p-4 text-sm leading-6 text-sky-100/90">
      💡 {children}
    </div>
  );
}

// Тугмаи амал (link ё button-намуд)
export function Pill({
  href,
  children,
  tone = "default",
}: {
  href: string;
  children: ReactNode;
  tone?: "default" | "accent";
}) {
  const base =
    "inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition";
  const styles =
    tone === "accent"
      ? "bg-gradient-to-r from-sky-500 to-fuchsia-500 text-white hover:opacity-90"
      : "border border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10";
  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
    </Link>
  );
}
