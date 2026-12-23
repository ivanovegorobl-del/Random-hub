import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Подбросить монетку онлайн (Орёл или Решка) и бросить игральные кубики",
  description: "Бесплатный онлайн-бросок монетки (Орёл или Решка) со счётчиком выпадений и генератор игральных костей (кубики D6, D10, D20 от 1 до 6 штук).",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
