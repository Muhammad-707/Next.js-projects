import Link from "next/link";
import Image from "next/image";
import { Badge, categories, type Category } from "@/components/ui";

// page.tsx — UI-и беназир барои роути "/". Барои дастрасии оммавии як сегмент
// ҲАТМӢ аст. Пешфарз Server Component. Ин саҳифа рӯйхати ҳамаи 22 конвенсияро
// ҳамчун харитаи навигатсия нишон медиҳад.

type Item = {
  icon: string;
  file: string;
  desc: string;
  href?: string; // агар демои клик-шаванда дошта бошад
  category: Category;
};

const items: Item[] = [
  // Асоси Routing
  { icon: "📄", file: "page.js", desc: "UI-и беназири як роут. Барои дастрасии оммавӣ ҲАТМӢ.", href: "/", category: "routing" },
  { icon: "🧩", file: "layout.js", desc: "Иҳотаи умумӣ, ки дар навигатсия боқӣ мемонад (навбари боло).", category: "routing" },
  { icon: "🔁", file: "template.js", desc: "Мисли layout, вале дар ҳар навигатсия remount мешавад.", category: "routing" },
  // Ҳолати Махсус
  { icon: "⏳", file: "loading.js", desc: "UI-и фаврии боркунӣ (Suspense) ҳангоми streaming.", href: "/slow", category: "special" },
  { icon: "💥", file: "error.js", desc: "Error boundary барои хатогиҳои runtime.", href: "/crash", category: "special" },
  { icon: "🔎", file: "not-found.js", desc: "UI барои notFound() ё роути номавҷуд (404).", href: "/nope", category: "special" },
  { icon: "🚫", file: "forbidden.js", desc: "UI барои forbidden() — коди 403.", href: "/secure?role=user", category: "special" },
  { icon: "🔐", file: "unauthorized.js", desc: "UI барои unauthorized() — коди 401.", href: "/secure?role=guest", category: "special" },
  { icon: "🪟", file: "default.js", desc: "Fallback барои слотҳои параллелӣ (dashboard/feed).", href: "/dashboard", category: "special" },
  // Backend & Server
  { icon: "🛰️", file: "route.js", desc: "Route Handler бо GET/POST (Web Request/Response API).", href: "/api/hello", category: "backend" },
  { icon: "🧱", file: "proxy.js", desc: "Пеш аз роут иҷро мешавад (пеш 'middleware'). Header + redirect.", href: "/old-home", category: "backend" },
  // Мониторинг
  { icon: "📡", file: "instrumentation.js", desc: "Мониторинги сервер (register, onRequestError). Дар терминал.", category: "monitor" },
  { icon: "📈", file: "instrumentation-client.js", desc: "Мониторинги браузер. Дар console-и браузер.", category: "monitor" },
  // Намунаи Роутинг
  { icon: "🔗", file: "[slug]", desc: "Dynamic Segment — қимат аз URL гирифта мешавад.", href: "/blog/hello-world", category: "pattern" },
  { icon: "📁", file: "(marketing)", desc: "Route Group — ба URL дохил намешавад.", href: "/about", category: "pattern" },
  { icon: "⚡", file: "@team", desc: "Parallel Route (slot) — дар паҳлӯ render мешавад.", href: "/dashboard", category: "pattern" },
  { icon: "🖼️", file: "(.)photo", desc: "Intercepting Route — модал ба ҷои саҳифаи пурра.", href: "/feed", category: "pattern" },
  // Дигар Конвенсия
  { icon: "🗂️", file: "public/", desc: "Файлҳои статикӣ (расмҳо). Ин лого аз public/ аст ↑.", category: "other" },
  { icon: "📦", file: "src/", desc: "Ҳамаи коди лоиҳа дар папкаи src/ ҷойгир аст.", category: "other" },
  { icon: "📝", file: "mdx-components.js", desc: "Танзими компонентҳои MDX. Саҳифаи .mdx-ро мебинед.", href: "/docs", category: "other" },
  { icon: "🗺️", file: "sitemap.js", desc: "Тавлиди sitemap.xml барои search engine-ҳо.", href: "/sitemap.xml", category: "other" },
  // Route Segment Config
  { icon: "⚙️", file: "Route Segment Config", desc: "dynamicParams, revalidate ва ғ. дар blog/[slug].", href: "/blog/hello-world", category: "config" },
];

// Гурӯҳбандӣ бо тартиби категорияҳо
const order = Object.keys(categories) as Category[];

export default function Home() {
  return (
    <div data-testid="home">
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02] px-8 py-14 text-center">
        <Image
          src="/globe.svg"
          alt=""
          width={120}
          height={120}
          className="mx-auto mb-6 opacity-80 invert"
          priority
        />
        <h1 className="mx-auto max-w-3xl bg-gradient-to-r from-sky-300 via-white to-fuchsia-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-5xl">
          22 конвенсияи Next.js 16 дар як лоиҳа
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-zinc-400">
          Ҳар як конвенсияи роутинг, ҳолати махсус ва танзимот — воқеан кор мекунад
          ва тайёр барои тест аст. Аз кортҳои поён клик кунед.
        </p>
        <div className="mt-4 flex justify-center gap-2 text-xs text-zinc-500">
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">App Router</span>
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">TypeScript</span>
          <span className="rounded-full bg-white/5 px-3 py-1 ring-1 ring-white/10">Tailwind v4</span>
        </div>
      </section>

      {/* ГУРӮҲҲО */}
      {order.map((cat) => {
        const group = items.filter((i) => i.category === cat);
        return (
          <section key={cat} className="mt-12">
            <div className="mb-4 flex items-center gap-3">
              <Badge category={cat} />
              <span className="text-sm text-zinc-500">{group.length} конвенсия</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.map((item) => {
                const inner = (
                  <div className="flex h-full flex-col gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.06]">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{item.icon}</span>
                      {item.href && (
                        <span className="text-xs text-zinc-500 transition group-hover:text-white">
                          намоиш →
                        </span>
                      )}
                    </div>
                    <code className="font-mono text-sm text-white">{item.file}</code>
                    <p className="text-sm leading-6 text-zinc-400">{item.desc}</p>
                  </div>
                );
                return item.href ? (
                  <Link key={item.file} href={item.href} className="group">
                    {inner}
                  </Link>
                ) : (
                  <div key={item.file}>{inner}</div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
