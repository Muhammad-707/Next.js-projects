import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

// layout.tsx (Root Layout) — ҲАТМӢ. Танҳо root layout тегҳои <html> ва <body>-ро
// муайян мекунад ва UI-и умумиро (навбари боло) дар бар мегирад. Дар навигатсия
// ҳолати худро нигоҳ медорад (remount намешавад).
const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Next.js 16 Lab — 22 конвенсия",
  description: "Ҳамаи конвенсияҳои роутинги Next.js 16 дар як лоиҳаи зебо",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tg" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full antialiased">
        {/* Навбари болоии часпак */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05060a]/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <Link href="/" className="group flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-fuchsia-500 text-lg font-bold text-white shadow-lg">
                N
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-sm font-semibold text-white">Next.js 16 Lab</span>
                <span className="text-xs text-zinc-500">22 конвенсия · як лоиҳа</span>
              </span>
            </Link>
            <nav className="hidden items-center gap-5 text-sm text-zinc-400 sm:flex">
              <Link href="/blog/hello-world" className="transition hover:text-white">Blog</Link>
              <Link href="/dashboard" className="transition hover:text-white">Dashboard</Link>
              <Link href="/feed" className="transition hover:text-white">Feed</Link>
              <Link href="/docs" className="transition hover:text-white">Docs</Link>
            </nav>
          </div>
        </header>

        {/* template.tsx дар инҷо {children}-ро иҳота мекунад */}
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>

        <footer className="mx-auto max-w-6xl px-6 py-10 text-center text-xs text-zinc-600">
          Сохта шуд бо Next.js 16.2 · App Router · Tailwind CSS v4
        </footer>
      </body>
    </html>
  );
}
