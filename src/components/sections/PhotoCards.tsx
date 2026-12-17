"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [5, 10, 7, 9, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 132;
const MIN_CARD = 64;

/**
 * Bounce Cards (React Bits) в самом низу левой колонки главной, под «Карьерой», только десктоп.
 * Размер карточек считается от ширины колонки; блок прижат к низу колонки.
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

  // На низком экране карточки уменьшаются по высоте свободного места, чтобы колонка не скроллилась.
  // 5 карточек: ширина веера ≈ размер + 4 шага по половине размера; тени и сдвиг при наведении могут выходить за колонку
  const card = box
    ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.w / (1 + 4 * 0.5 + 0.1), box.h - 56))
    : 0;

  return (
    <div
      ref={ref}
      className="hidden lg:flex lg:flex-1 lg:items-end lg:justify-center"
      style={{ minHeight: MIN_CARD + 56 }}
    >
      {box && card > 0 && (
        <BounceCards
          images={PHOTOS}
          containerWidth={box.w}
          containerHeight={Math.round(card) + 56}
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
