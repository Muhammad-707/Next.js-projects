import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dubai Estate - недвижимость в Дубае",
  description: "Продажа и покупка домов и квартир в Дубае",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-800">
        <header className="flex items-center justify-between px-8 py-5 bg-blue-900 text-white shadow-lg">
          <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
            <img src="/logo.svg" alt="Логотип Dubai Estate" className="w-11 h-11" />
            <span>
              Dubai <span className="text-amber-400">Estate</span>
            </span>
          </Link>
          <nav className="flex gap-6 text-lg">
            <Link href="/" className="hover:text-blue-300">
              Главная
            </Link>
            <Link href="/about" className="hover:text-blue-300">
              О нас
            </Link>
            <Link href="/contact" className="hover:text-blue-300">
              Контакты
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-blue-950 text-blue-200 text-center py-8">
          <div className="flex items-center justify-center gap-3">
            <img src="/logo.svg" alt="Логотип Dubai Estate" className="w-9 h-9" />
            <p className="text-lg font-semibold text-white">Dubai Estate</p>
          </div>
          <p className="mt-2">© 2026 Dubai Estate. Все права защищены.</p>
          <p className="text-sm mt-1">Downtown Dubai, ОАЭ</p>
        </footer>
      </body>
    </html>
  );
}
