"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [2, 5, 6, 7, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 190;
const MIN_CARD = 64;

/**
 * Bounce Cards (React Bits) в левой колонке главной, между текстом и «Карьерой», только десктоп.
 * Блок занимает всё свободное место между ними, размер карточек подстраивается под него,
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

  // 5 карточек: ширина веера ≈ размер + 4 шага по половине размера; тени и сдвиг при наведении могут выходить за колонку
  const card = box
    ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.h - 56, box.w / (1 + 4 * 0.5 + 0.1)))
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
          containerHeight={Math.min(box.h, card + 56)}
          cardSize={Math.round(card)}
          spread={Math.round(card * 0.5)}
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
