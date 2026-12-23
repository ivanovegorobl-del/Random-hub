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
  { title: "Бойцовский клуб", year: 1999, genre: "Триллер", rating: 8.7 },
  { title: "Побег из Шоушенка", year: 1994, genre: "Драма", rating: 9.1 },
  { title: "Форрест Гамп", year: 1994, genre: "Драма", rating: 8.9 },
  { title: "Матрица", year: 1999, genre: "Фантастика", rating: 8.5 },
  { title: "Мальчишник в Вегасе", year: 2009, genre: "Комедия", rating: 7.9 },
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
    <div className="max-w-xl mx-auto space-y-8">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5 text-center">
        <h1 className="text-2xl font-bold">Что посмотреть вечером — случайный фильм</h1>
        <div className="flex flex-wrap justify-center gap-2">
          {["Все", "Фантастика", "Комедия", "Боевик", "Триллер", "Драма"].map((g) => (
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

      <section className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl p-6 space-y-4 text-sm text-zinc-400">
        <h2 className="text-lg font-semibold text-zinc-200">Как выбрать интересный фильм на вечер?</h2>
        <p>Когда не хочется тратить полчаса на листание каталогов онлайн-кинотеатров, рандомайзер кино предложит проверенную картину с высоким зрительским рейтингом под выбранный жанр.</p>
        <div className="space-y-2 pt-2">
          <h3 className="font-medium text-zinc-200">По какому принципу отобраны фильмы?</h3>
          <p>В подборку включены только фильмы с оценкой выше 7.5 баллов, которые отлично подходят для просмотра одному, в компании друзей или вдвоём.</p>
        </div>
      </section>
    </div>
  );
}
