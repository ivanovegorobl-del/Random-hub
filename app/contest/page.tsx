"use client";
import { useState } from "react";

export default function ContestPage() {
  const [list, setList] = useState("@alex_ivanov\n@maria_k\n@dmitry_pro\n@elena_star\n@max_gamer");
  const [winnersCount, setWinnersCount] = useState(1);
  const [uniqueOnly, setUniqueOnly] = useState(true);
  const [winners, setWinners] = useState<string[]>([]);

  const pickWinners = () => {
    let entries = list.split("\n").map((s) => s.trim()).filter(Boolean);
    if (uniqueOnly) entries = Array.from(new Set(entries));

    for (let i = entries.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [entries[i], entries[j]] = [entries[j], entries[i]];
    }
    setWinners(entries.slice(0, Math.min(winnersCount, entries.length)));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5">
        <h1 className="text-2xl font-bold">Выбрать победителя конкурса по списку онлайн</h1>
        <textarea rows={8} value={list} onChange={(e) => setList(e.target.value)} placeholder="Вставьте список участников..." className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm" />
        <div className="flex flex-wrap items-center gap-4">
          <label className="text-sm text-zinc-300 flex items-center gap-2">
            Призовых мест:
            <input type="number" min={1} max={50} value={winnersCount} onChange={(e) => setWinnersCount(Math.max(1, +e.target.value))} className="w-20 px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-white" />
          </label>
          <label className="text-sm text-zinc-300 flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={uniqueOnly} onChange={(e) => setUniqueOnly(e.target.checked)} />
            Убрать дубликаты
          </label>
        </div>
        <button onClick={pickWinners} className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold transition">
          Выбрать победителя
        </button>

        {winners.length > 0 && (
          <div className="p-4 rounded-xl bg-zinc-950 border border-amber-500/40 space-y-2">
            <div className="text-sm text-zinc-400">🏆 Победители:</div>
            {winners.map((w, idx) => (
              <div key={idx} className="text-lg font-bold text-amber-400">
                {idx + 1}. {w}
              </div>
            ))}
          </div>
        )}
      </div>

      <section className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 space-y-4 text-sm text-zinc-400">
        <h2 className="text-lg font-semibold text-zinc-200">Как провести честный розыгрыш по списку (FAQ)</h2>
        <p>Инструмент позволяет быстро определить одного или нескольких победителей среди списка имён, никнеймов Telegram, ВКонтакте или номеров билетов без регистрации и ограничения на размер списка.</p>
        <div className="space-y-3 pt-2">
          <div>
            <h3 className="font-medium text-zinc-200">Зачем нужна функция «Убрать дубликаты»?</h3>
            <p>Если один и тот же человек оставил несколько комментариев или попал в таблицу дважды, галочка «Убрать дубликаты» автоматически оставит только одно упоминание, чтобы шансы у всех были равными.</p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-200">Сохраняются ли списки участников на сервере?</h3>
            <p>Нет, все данные обрабатываются исключительно в памяти вашего браузера и никуда не передаются.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
