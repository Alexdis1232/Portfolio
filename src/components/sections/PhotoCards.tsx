"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [5, 10, 7, 9, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 320;
const MIN_CARD = 64;

/**
 * Bounce Cards (React Bits) в самом низу левой колонки главной, под «Карьерой», только десктоп.
 * Размер карточек растёт с высотой экрана: фото занимают всё свободное место под «Карьерой».
 * Чем больше карточки, тем сильнее они перекрываются, чтобы веер оставался шириной примерно с колонку.
 * На очень высоких экранах (карточки упёрлись в MAX_CARD) фото стоят сразу под «Карьерой», остаток места уходит вниз.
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

  // Высота карточки = свободная высота блока (минус запас на поворот и тень), в пределах MIN..MAX
  const card = box ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.h - 56)) : 0;
  // Шаг веера: 5 карточек занимают ширину колонки, края могут немного выходить за неё
  const spread = box
    ? Math.max(card * 0.2, Math.min(card * 0.5, (box.w + 100 - card * 1.1) / 4))
    : 0;

  return (
    <div
      ref={ref}
      className="hidden lg:flex lg:flex-1 lg:items-start lg:justify-center"
      style={{ minHeight: MIN_CARD + 56 }}
    >
      {box && card > 0 && (
        <BounceCards
          images={PHOTOS}
          containerWidth={box.w}
          containerHeight={Math.round(card) + 56}
          cardSize={Math.round(card)}
          spread={Math.round(spread)}
          rotation={8}
          animationDelay={0.6}
          borderWidth={4}
          radius={16}
          pushDistance={Math.round(Math.max(spread * 0.8, card * 0.18))}
          hoverScale={1.08}
        />
      )}
    </div>
  );
}
