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
    return <main className="pb-0 pt-[88px] sm:pt-28 lg:pt-0">{children}</main>;
  }

  // CV: без верхнего навбара, снизу свой таббар
  if (pathname === "/cv") {
    return (
      <main className="px-3 pb-[120px] pt-3 sm:px-6 sm:pb-[140px] sm:pt-6 lg:pt-10">{children}</main>
    );
  }

  return (
    <Container>
      <main className="pb-[10px] pt-[88px] sm:pt-28 lg:pb-[94px] lg:pt-10">{children}</main>
    </Container>
  );
}
