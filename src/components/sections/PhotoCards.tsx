"use client";

import { useEffect, useRef, useState } from "react";
import BounceCards from "@/components/BounceCards";

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [5, 10, 7, 9, 8].map((n) => `/photos/photo-${n}.jpg`);

const CARD = 220;
/** Запас по краям, чтобы наклонённые крайние карточки не вылезали за ширину колонки */
const EDGE = 24;

/**
 * Bounce Cards (React Bits) в самом верху правой колонки главной, на всю её ширину, только десктоп.
 * Шаг между карточками считается от ширины, чтобы веер занимал колонку целиком.
 * Тени и сдвиг при наведении ничем не обрезаются.
 */
export function PhotoCards() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const spread = width ? Math.round((width - CARD - EDGE * 2) / (PHOTOS.length - 1)) : 0;

  return (
    <div ref={ref} className="hidden lg:mb-10 lg:mt-6 lg:block" style={{ height: CARD + 60 }}>
      {width > 0 && (
        <BounceCards
          images={PHOTOS}
          containerWidth={width}
          containerHeight={CARD + 60}
          cardSize={CARD}
          spread={spread}
          rotation={8}
          animationDelay={0.4}
          borderWidth={6}
          radius={24}
          pushDistance={30}
          hoverScale={1.06}
        />
      )}
    </div>
  );
}
