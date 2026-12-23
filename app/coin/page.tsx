"use client";
import { useState } from "react";

export default function CoinAndDicePage() {
  const [coinSide, setCoinSide] = useState<"Орёл" | "Решка" | null>(null);
  const [flipping, setFlipping] = useState(false);
  const [stats, setStats] = useState({ heads: 0, tails: 0 });

  const [diceCount, setDiceCount] = useState(2);
  const [diceSides, setDiceSides] = useState(6);
  const [diceResults, setDiceResults] = useState<number[]>([]);
  const [rolling, setRolling] = useState(false);

  const flipCoin = () => {
    if (flipping) return;
    setFlipping(true);
    setTimeout(() => {
      const isHeads = Math.random() < 0.5;
      const result = isHeads ? "Орёл" : "Решка";
      setCoinSide(result);
      setStats((prev) => ({
        heads: prev.heads + (isHeads ? 1 : 0),
        tails: prev.tails + (!isHeads ? 1 : 0),
      }));
      setFlipping(false);
    }, 600);
  };

  const rollDice = () => {
    if (rolling) return;
    setRolling(true);
    setTimeout(() => {
      const rolls = Array.from(
        { length: diceCount },
        () => Math.floor(Math.random() * diceSides) + 1
      );
      setDiceResults(rolls);
      setRolling(false);
    }, 450);
  };

  const diceSum = diceResults.reduce((acc, n) => acc + n, 0);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Блок Монетки */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-between space-y-6 text-center">
          <div className="space-y-1">
            <h1 className="text-xl font-bold">Подбросить монетку онлайн</h1>
            <p className="text-xs text-zinc-400">Орёл или Решка — честный бросок 50 на 50</p>
          </div>

          <div
            className={`w-32 h-32 rounded-full border-4 border-amber-400 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-zinc-950 font-extrabold text-2xl shadow-xl transition-transform duration-500 ${
              flipping ? "animate-spin scale-110" : ""
            }`}
          >
            {flipping ? "..." : coinSide || "🪙"}
          </div>

          <div className="space-y-3 w-full">
            <button
              onClick={flipCoin}
              disabled={flipping}
              className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-semibold transition"
            >
              {flipping ? "Подбрасываем..." : "Подбросить монетку"}
            </button>

            <div className="flex justify-center gap-4 text-xs text-zinc-400">
              <span>Орёл: <strong className="text-zinc-200">{stats.heads}</strong></span>
              <span>Решка: <strong className="text-zinc-200">{stats.tails}</strong></span>
              {(stats.heads > 0 || stats.tails > 0) && (
                <button
                  onClick={() => { setStats({ heads: 0, tails: 0 }); setCoinSide(null); }}
                  className="text-amber-400 hover:underline"
                >
                  Сбросить
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Блок Кубиков */}
        <section className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          <div className="space-y-1 text-center">
            <h2 className="text-xl font-bold">Бросить игральные кубики</h2>
            <p className="text-xs text-zinc-400">Виртуальные кости от 1 до 6 штук (D6, D10, D20)</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs text-zinc-400">
              <span>Количество кубиков</span>
              <select
                value={diceCount}
                onChange={(e) => setDiceCount(+e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} шт.</option>
                ))}
              </select>
            </label>

            <label className="space-y-1 text-xs text-zinc-400">
              <span>Тип кубика</span>
              <select
                value={diceSides}
                onChange={(e) => setDiceSides(+e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm"
              >
                <option value={6}>Классический (D6)</option>
                <option value={8}>Восьмигранник (D8)</option>
                <option value={10}>Десятигранник (D10)</option>
                <option value={12}>Двенадцатигранник (D12)</option>
                <option value={20}>Двадцатигранник (D20)</option>
              </select>
            </label>
          </div>

          <div className="min-h-[84px] flex flex-col items-center justify-center gap-2">
            {diceResults.length > 0 ? (
              <>
                <div className="flex flex-wrap justify-center gap-2">
                  {diceResults.map((val, idx) => (
                    <div
                      key={idx}
                      className={`w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-xl font-bold text-amber-400 shadow ${
                        rolling ? "animate-bounce" : ""
                      }`}
                    >
                      {val}
                    </div>
                  ))}
                </div>
                {diceResults.length > 1 && (
                  <div className="text-xs text-zinc-400">
                    Сумма очков: <strong className="text-white">{diceSum}</strong>
                  </div>
                )}
              </>
            ) : (
              <div className="text-sm text-zinc-500">Нажмите кнопку ниже, чтобы бросить кости</div>
            )}
          </div>

          <button
            onClick={rollDice}
            disabled={rolling}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-semibold transition"
          >
            {rolling ? "Бросаем..." : "Бросить кубики"}
          </button>
        </section>
      </div>

      {/* SEO-блок и FAQ */}
      <section className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 space-y-4 text-sm text-zinc-400">
        <h2 className="text-lg font-semibold text-zinc-200">Онлайн-монетка и генератор игральных костей (FAQ)</h2>
        <p>Инструмент заменяет обычную монету или набор кубиков, когда их нет под рукой. Подходит для разрешения споров («Орёл или Решка»), настольных игр (Монополия, Нарды, D&D) и быстрого жребия в компании.</p>
        <div className="space-y-3 pt-2">
          <div>
            <h3 className="font-medium text-zinc-200">Какова вероятность выпадения Орла или Решки?</h3>
            <p>Вероятность строго равна 50% на 50%. Каждый новый бросок полностью независим от предыдущих результатов.</p>
          </div>
          <div>
            <h3 className="font-medium text-zinc-200">Можно ли бросить сразу несколько кубиков?</h3>
            <p>Да, выберите от 1 до 6 кубиков и нужную гранность (от классического D6 до D20) — сервис автоматически покажет значение каждого кубика и их общую сумму.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
