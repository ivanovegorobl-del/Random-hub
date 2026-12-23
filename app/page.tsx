"use client";
import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(1);
  const [noRepeat, setNoRepeat] = useState(true);
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const low = Math.min(min, max);
    const high = Math.max(min, max);
    const available = high - low + 1;
    const targetCount = noRepeat ? Math.min(count, available) : count;

    if (noRepeat) {
      const pool = Array.from({ length: available }, (_, i) => low + i);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      setResults(pool.slice(0, targetCount));
    } else {
      setResults(
        Array.from({ length: targetCount }, () =>
          Math.floor(Math.random() * available) + low
        )
      );
    }
  };

  return (
    <div className="space-y-8">
      <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
        <h1 className="text-2xl font-bold">Генератор случайных чисел онлайн без повторов</h1>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="space-y-1 text-sm text-zinc-400">
            <span>От</span>
            <input type="number" value={min} onChange={(e) => setMin(+e.target.value)} className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white" />
          </label>
          <label className="space-y-1 text-sm text-zinc-400">
            <span>До</span>
            <input type="number" value={max} onChange={(e) => setMax(+e.target.value)} className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white" />
          </label>
          <label className="space-y-1 text-sm text-zinc-400">
            <span>Количество чисел</span>
            <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(Math.max(1, +e.target.value))} className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white" />
          </label>
        </div>

        <label className="flex items-center gap-2 text-sm text-zinc-300 cursor-pointer">
          <input type="checkbox" checked={noRepeat} onChange={(e) => setNoRepeat(e.target.checked)} className="rounded" />
          Исключить повторения
        </label>

        <button onClick={generate} className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold transition">
          Сгенерировать
        </button>

        {results.length > 0 && (
          <div className="pt-4 border-t border-zinc-800">
            <div className="text-xs text-zinc-400 mb-2">Результат:</div>
            <div className="flex flex-wrap gap-2">
              {results.map((num, idx) => (
                <span key={idx} className="px-4 py-2 rounded-xl bg-zinc-800 text-amber-400 font-bold text-xl">
                  {num}
                </span>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/wheel" className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition">
          <div className="font-semibold text-lg mb-1">🎡 Колесо фортуны</div>
          <p className="text-sm text-zinc-400">Впишите свои варианты и крутите колесо случайного выбора.</p>
        </Link>
        <Link href="/contest" className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition">
          <div className="font-semibold text-lg mb-1">🏆 Конкурс по списку</div>
          <p className="text-sm text-zinc-400">Честный выбор победителей из списка участников или комментариев.</p>
        </Link>
        <Link href="/movie" className="p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-amber-500/50 transition">
          <div className="font-semibold text-lg mb-1">🎬 Фильм на вечер</div>
          <p className="text-sm text-zinc-400">Подбор случайного фильма с высоким рейтингом под ваше настроение.</p>
        </Link>
      </section>

      <section className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 space-y-4 text-sm text-zinc-400">
        <h2 className="text-lg font-semibold text-zinc-200">О генераторе случайных чисел и частые вопросы (FAQ)</h2>
        <p>Бесплатный онлайн-рандомайзер помогает мгновенно получить одно или несколько случайных чисел в заданном диапазоне. Подходит для проведения розыгрышей по номерам комментариев, жеребьёвок, настольных игр и учебных задач.</p>
        <div className="space-y-3 pt-2">
          <div>
            <h3 className="font-medium text-zinc-200">Как работает режим без повторений?</h3>
            <p>При включённой галочке «Исключить повторения» алгоритм перемешивает все числа в указанном интервале и выдаёт уникальные значения — одно и то же число не выпадет дважды за одну генерацию.</p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-200">Можно ли использовать генератор для розыгрышей в соцсетях?</h3>
            <p>Да, просто укажите диапазон от 1 до общего числа участников и нажмите «Сгенерировать». Все вычисления происходят мгновенно прямо в вашем браузере.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
