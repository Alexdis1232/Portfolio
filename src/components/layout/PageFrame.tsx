"use client";

import { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";

/**
 * Главная сама раскладывает экран на две колонки, поэтому ей не нужен
 * узкий контейнер. Остальные страницы живут в нём, как раньше.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  if (pathname === "/") {
    return <main className="pb-0">{children}</main>;
  }

  return (
    <Container>
      <main className="pb-[94px] pt-6 sm:pt-10">{children}</main>
    </Container>
  );
}
