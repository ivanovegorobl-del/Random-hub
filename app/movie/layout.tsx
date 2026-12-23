import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Что посмотреть вечером — генератор случайных фильмов с высоким рейтингом",
  description: "Не знаете, какое кино включить? Выберите жанр и получите случайный фильм с высоким рейтингом за один клик.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
