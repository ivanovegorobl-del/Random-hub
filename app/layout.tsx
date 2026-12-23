import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Рандомайзер Онлайн — Колесо фортуны, генератор чисел и выбор победителя",
  description: "Бесплатные онлайн-генераторы решений: крутить колесо фортуны со своими вариантами, выбрать победителя конкурса по списку, случайные числа без повторов, монетка, кубики и выбор фильма на вечер.",
  verification: {
    yandex: "c3c7b684b296b33d",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100 antialiased">
        <header className="border-b border-zinc-800 bg-zinc-900/70 backdrop-blur sticky top-0 z-50">
          <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <Link href="/" className="font-bold text-lg tracking-tight text-amber-400">
              🎲 RandomHub
            </Link>
            <nav className="flex flex-wrap gap-2 text-sm">
              <Link href="/wheel" className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                Колесо фортуны
              </Link>
              <Link href="/contest" className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                Конкурс по списку
              </Link>
              <Link href="/" className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                Случайные числа
              </Link>
              <Link href="/coin" className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                Монетка и кубики
              </Link>
              <Link href="/movie" className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition">
                Фильм на вечер
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-500">
          RandomHub — бесплатные генераторы случайного выбора и решений онлайн
        </footer>
      </body>
    </html>
  );
}
