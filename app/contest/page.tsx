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
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold">Выбор победителя конкурса по списку</h1>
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
  );
}
