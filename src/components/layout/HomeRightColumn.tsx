"use client";

import { ReactNode, useEffect, useRef } from "react";
import { CONTAINER_MAX_WIDTH } from "@/config/layout";

/** Должно совпадать с отступами .home-split в globals.css */
const SIDE_PADDING = 40;
const COLUMN_GAP = 120;
const LEFT_MIN_WIDTH = 340;
const LEFT_MAX_WIDTH = 440;
/** Прежний зазор: по нему считается ширина левой колонки, чтобы она не менялась */
const BASE_GAP = 56;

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
      const leftWidth = Math.min(
        LEFT_MAX_WIDTH,
        Math.max(LEFT_MIN_WIDTH, width - SIDE_PADDING * 2 - BASE_GAP - CONTAINER_MAX_WIDTH),
      );
      const available = width - SIDE_PADDING * 2 - COLUMN_GAP - leftWidth;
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
