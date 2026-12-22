"use client";
import { useState } from "react";

const MOVIES = [
  { title: "Интерстеллар", year: 2014, genre: "Фантастика", rating: 8.6 },
  { title: "Начало", year: 2010, genre: "Фантастика", rating: 8.7 },
  { title: "1+1", year: 2011, genre: "Комедия", rating: 8.8 },
  { title: "Джентльмены", year: 2019, genre: "Боевик", rating: 8.6 },
  { title: "Остров проклятых", year: 2009, genre: "Триллер", rating: 8.5 },
  { title: "Паразиты", year: 2019, genre: "Триллер", rating: 8.5 },
  { title: "Достать ножи", year: 2019, genre: "Комедия", rating: 8.1 },
  { title: "Грань будущего", year: 2014, genre: "Фантастика", rating: 8.0 },
  { title: "Зеленая книга", year: 2018, genre: "Комедия", rating: 8.5 },
  { title: "Джон Уик", year: 2014, genre: "Боевик", rating: 7.5 },
];

export default function MoviePage() {
  const [genre, setGenre] = useState("Все");
  const [selected, setSelected] = useState<(typeof MOVIES)[0] | null>(null);

  const pickMovie = () => {
    const filtered = genre === "Все" ? MOVIES : MOVIES.filter((m) => m.genre === genre);
    const random = filtered[Math.floor(Math.random() * filtered.length)];
    setSelected(random);
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5 max-w-xl mx-auto text-center">
      <h1 className="text-2xl font-bold">Что посмотреть вечером?</h1>
      <div className="flex flex-wrap justify-center gap-2">
        {["Все", "Фантастика", "Комедия", "Боевик", "Триллер"].map((g) => (
          <button key={g} onClick={() => setGenre(g)} className={`px-4 py-2 rounded-xl text-sm transition ${genre === g ? "bg-amber-500 text-zinc-950 font-semibold" : "bg-zinc-800 text-zinc-300"}`}>
            {g}
          </button>
        ))}
      </div>
      <button onClick={pickMovie} className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold transition">
        Подобрать случайный фильм
      </button>

      {selected && (
        <div className="p-5 rounded-xl bg-zinc-950 border border-zinc-800 space-y-1">
          <div className="text-xl font-bold text-amber-400">{selected.title} ({selected.year})</div>
          <div className="text-sm text-zinc-400">Жанр: {selected.genre} • Рейтинг: ⭐ {selected.rating}</div>
        </div>
      )}
    </div>
  );
}
