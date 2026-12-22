"use client";
import { useState, useRef, useEffect } from "react";

const COLORS = ["#f59e0b", "#10b981", "#3b82f6", "#8b5cf6", "#ec4899", "#ef4444", "#14b8a6", "#f97316"];

export default function WheelPage() {
  const [text, setText] = useState("Пицца\nСуши\nБургеры\nШаурма\nПаста\nПоке");
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const items = text.split("\n").map((s) => s.trim()).filter(Boolean);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = canvas.width;
    const center = size / 2;
    ctx.clearRect(0, 0, size, size);

    if (items.length === 0) return;
    const arc = (2 * Math.PI) / items.length;

    items.forEach((item, i) => {
      const angle = i * arc;
      ctx.beginPath();
      ctx.fillStyle = COLORS[i % COLORS.length];
      ctx.moveTo(center, center);
      ctx.arc(center, center, center - 8, angle, angle + arc);
      ctx.fill();

      ctx.save();
      ctx.translate(center, center);
      ctx.rotate(angle + arc / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(item.slice(0, 18), center - 24, 5);
      ctx.restore();
    });
  }, [items]);

  const spin = () => {
    if (spinning || items.length < 2) return;
    setSpinning(true);
    setWinner(null);

    const extraSpins = 5 + Math.floor(Math.random() * 5);
    const randomDeg = Math.floor(Math.random() * 360);
    const newRotation = rotation + extraSpins * 360 + randomDeg;
    setRotation(newRotation);

    setTimeout(() => {
      const normalized = (360 - (newRotation % 360) + 270) % 360;
      const sliceDeg = 360 / items.length;
      const index = Math.floor(normalized / sliceDeg) % items.length;
      setWinner(items[index]);
      setSpinning(false);
    }, 4000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 text-2xl">▼</div>
          <canvas
            ref={canvasRef}
            width={320}
            height={320}
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning ? "transform 4s cubic-bezier(0.17, 0.67, 0.12, 0.99)" : "none",
            }}
            className="rounded-full border-4 border-zinc-800 shadow-2xl"
          />
        </div>
        <button onClick={spin} disabled={spinning || items.length < 2} className="px-8 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-zinc-950 font-bold text-lg transition">
          {spinning ? "Крутится..." : "Крутить колесо"}
        </button>
        {winner && (
          <div className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500 text-emerald-300 font-bold text-xl text-center">
            🎉 Выпало: {winner}
          </div>
        )}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-3">
        <h1 className="text-xl font-bold">Колесо фортуны онлайн</h1>
        <p className="text-sm text-zinc-400">Введите варианты (каждый с новой строки):</p>
        <textarea rows={9} value={text} onChange={(e) => setText(e.target.value)} className="w-full p-3 rounded-xl bg-zinc-950 border border-zinc-800 text-white text-sm" />
      </div>
    </div>
  );
}
