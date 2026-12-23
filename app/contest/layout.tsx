import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Выбрать победителя конкурса по списку онлайн — честный рандомайзер",
  description: "Бесплатный генератор победителей розыгрыша по списку участников или комментариев с защитой от дубликатов.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
