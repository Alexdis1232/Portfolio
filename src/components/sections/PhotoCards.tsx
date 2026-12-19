"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";
import { Caveat } from "next/font/google";
import BounceCards from "@/components/BounceCards";
import { playCardSound, preloadCardSound } from "@/lib/buttonClickSound";

const handwritten = Caveat({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/** Фото лежат в public/photos/. Порядок в массиве = порядок карточек слева направо */
const PHOTOS = [5, 10, 7, 9, 8].map((n) => `/photos/photo-${n}.jpg`);

const MAX_CARD = 320;
const MIN_CARD = 64;
/** Место под подпись «hiking lover» под карточками */
const CAPTION_H = 20;
/** На больших мониторах (ширина окна от LARGE_SCREEN) карточки уменьшены до 0,8; на ноутбуках размер прежний */
const LARGE_SCALE = 0.8;
const LARGE_SCREEN = "(min-width: 1800px)";

/**
 * Bounce Cards (React Bits) в самом низу левой колонки главной, под «Карьерой», только десктоп.
 * Размер карточек растёт с высотой экрана: фото занимают всё свободное место под «Карьерой».
 * Чем больше карточки, тем сильнее они перекрываются, чтобы веер оставался шириной примерно с колонку.
 * Блок привязан к низу колонки: на высоких экранах лишнее место остаётся над фото.
 */
export function PhotoCards() {
  // Фото начинают грузиться сразу с HTML, чтобы карточки появились без задержки
  PHOTOS.forEach((src) => preload(src, { as: "image" }));

  const ref = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [large, setLarge] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(LARGE_SCREEN);
    const update = () => setLarge(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const SCALE = large ? LARGE_SCALE : 1;

  useEffect(() => preloadCardSound(), []);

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
  const full = box
    ? Math.max(MIN_CARD, Math.min(MAX_CARD, box.h - 56 - CAPTION_H))
    : 0;
  const card = full * SCALE;
  const w = box ? box.w * SCALE : 0;
  // Шаг веера: 5 карточек занимают ширину колонки, края могут немного выходить за неё
  const spread = box
    ? Math.max(card * 0.2, Math.min(card * 0.5, (w + 100 * SCALE - card * 1.1) / 4))
    : 0;

  return (
    <div
      ref={ref}
      className="hidden lg:flex lg:flex-1 lg:items-end lg:justify-center"
      style={{ minHeight: MIN_CARD + 56 + CAPTION_H }}
    >
      {box && card > 0 && (
        <div
          className="relative"
          style={{
            width: Math.round(w),
            height: Math.round(card) + Math.round(56 * SCALE) + CAPTION_H,
          }}
        >
          <BounceCards
            images={PHOTOS}
            containerWidth={Math.round(w)}
            containerHeight={Math.round(card) + Math.round(56 * SCALE)}
            cardSize={Math.round(card)}
            spread={Math.round(spread)}
            rotation={8}
            animationDelay={0}
            borderWidth={4}
            radius={16}
            pushDistance={Math.round(Math.max(spread * 0.8, card * 0.18))}
            hoverScale={1.08}
            onCardHover={playCardSound}
          />
          <span
            className={`${handwritten.className} pointer-events-none absolute bottom-0 right-0 -rotate-3 select-none text-[34px] leading-none text-neutral-700`}
          >
            hiking lover
          </span>
        </div>
      )}
    </div>
  );
}
