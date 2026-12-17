"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [1, 5, 6, 7, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 150;
const MIN_CARD = 64;

/**
 * Bounce Cards (React Bits) в самом низу левой колонки главной, только десктоп.
 * Блок занимает всё место под «Карьерой», размер карточек подстраивается под него,
 * чтобы левая колонка по-прежнему влезала в экран без скролла.
 */
export function PhotoCards() {
  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setBox({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // 5 карточек: ширина веера ≈ размер + 4 шага по 0.62 размера, плюс запас на наклон
  const card = box
    ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.h - 24, (box.w - 24) / (1 + 4 * 0.62)))
    : 0;

  return (
    <div
      ref={ref}
      className="hidden lg:flex lg:min-h-[88px] lg:flex-1 lg:items-center lg:justify-center"
    >
      {box && card > 0 && (
        <BounceCards
          images={PHOTOS}
          containerWidth={box.w}
          containerHeight={Math.min(box.h, card + 40)}
          cardSize={Math.round(card)}
          spread={Math.round(card * 0.62)}
          rotation={8}
          animationDelay={0.6}
          borderWidth={4}
          radius={16}
          pushDistance={Math.round(card * 0.3)}
          hoverScale={1.08}
        />
      )}
    </div>
  );
}
