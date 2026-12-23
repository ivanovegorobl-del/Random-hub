import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Колесо фортуны онлайн — крутить колесо выбора со своими вариантами",
  description: "Бесплатное колесо фортуны онлайн: впишите свои слова или имена и крутите барабан случайного выбора для игр, стримов и розыгрышей.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
