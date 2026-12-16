"use client";

import { ReactNode, useEffect, useRef } from "react";
import { CONTAINER_MAX_WIDTH } from "@/config/layout";

/** Должно совпадать с отступами .home-split в globals.css */
const SIDE_PADDING = 40;
const COLUMN_GAP = 56;
const LEFT_MIN_WIDTH = 340;

/**
 * Сетка кейсов и концептов свёрстана под ширину 890px. Когда экран уже,
 * правая колонка уменьшается целиком, чтобы сетка не ломалась.
 */
export function HomeRightColumn({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const width = document.documentElement.clientWidth;
      if (width < 1024) {
        el.style.removeProperty("--right-zoom");
        return;
      }
      const available = width - SIDE_PADDING * 2 - COLUMN_GAP - LEFT_MIN_WIDTH;
      const zoom = Math.min(1, available / CONTAINER_MAX_WIDTH);
      el.style.setProperty("--right-zoom", zoom.toFixed(4));
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return (
    <div ref={ref} className="home-right">
      {children}
    </div>
  );
}
